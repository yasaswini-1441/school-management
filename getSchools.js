 
import { connectDB } from '../../lib/db';

export default async function handler(req, res) {
  const db = await connectDB();

  if (req.method === 'GET') {
    const [rows] = await db.execute('SELECT * FROM schools');
    res.status(200).json(rows);
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
