"use client";
import { useState } from "react";

export default function AddSchool() {
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    // Simple validation
    const email = formData.get("email_id");
    const contact = formData.get("contact");
    if (email && !/^\S+@\S+$/.test(email)) {
      setMessage("Invalid email");
      return;
    }
    if (contact && contact.length > 20) {
      setMessage("Contact number too long");
      return;
    }

    try {
      const res = await fetch("/api/addSchool", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setMessage("School added successfully!");
        form.reset();
      } else {
        const data = await res.json();
        setMessage(data.message || "Failed to add school");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="container">
      <h1>Add School</h1>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Name *</label>
        <input type="text" name="name" required />

        <label>Address *</label>
        <textarea name="address" required></textarea>

        <label>City *</label>
        <input type="text" name="city" required />

        <label>State</label>
        <input type="text" name="state" />

        <label>Contact</label>
        <input type="text" name="contact" />

        <label>Email</label>
        <input type="email" name="email_id" />

        <label>Image</label>
        <input type="file" name="image" accept="image/*" />

        <button type="submit">Add School</button>
      </form>

      {message && <p className="message">{message}</p>}

      <style jsx>{`
        .container { max-width: 720px; margin: 2rem auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background: #f9f9f9; }
        h1 { text-align: center; margin-bottom: 1rem; }
        form { display: flex; flex-direction: column; gap: 10px; }
        label { font-weight: bold; }
        input, textarea { padding: 8px; border: 1px solid #ccc; border-radius: 4px; width: 100%; }
        button { padding: 10px; background: #0070f3; color: white; border: none; border-radius: 5px; cursor: pointer; }
        button:hover { background: #005bb5; }
        .message { margin-top: 1rem; font-weight: bold; }
        @media (max-width: 600px) { .container { padding: 15px; } }
      `}</style>
    </div>
  );
}
