import formidable from "formidable";
import fs from "fs";
import path from "path";
import { getPool } from "../../lib/db";

export const config = { api: { bodyParser: false } };

// Ensure upload folder exists
const uploadDir = path.join(process.cwd(), "public/schoolImages");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const form = formidable({ multiples: false });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error("Form parse error:", err);
      return res.status(500).json({ message: "Form parsing failed" });
    }

    try {
      const { name, address, city, state, contact, email_id } = fields;

      // Validate required fields
      if (!name || !address || !city) {
        return res.status(400).json({ message: "Name, address, and city are required." });
      }

      let imageName = null;
      const file = files.image;

      // Handle file upload safely
      if (file && file.filepath) {
        const ext = file.originalFilename ? path.extname(file.originalFilename) : "";
        imageName = `${Date.now()}${ext}`;
        await fs.promises.rename(file.filepath, path.join(uploadDir, imageName));
      }

      const pool = getPool();
      await pool.query(
        "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state || null, contact || null, email_id || null, imageName]
      );

      res.status(200).json({ message: "School added successfully!" });
    } catch (error) {
      console.error("DB insert error:", error);
      res.status(500).json({ message: error.message });
    }
  });
}
