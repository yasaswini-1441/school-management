import { getPool } from "../lib/db";

export async function getServerSideProps() {
  const pool = getPool();
  const [rows] = await pool.query("SELECT * FROM schools ORDER BY id DESC");
  return { props: { schools: JSON.parse(JSON.stringify(rows)) } };
}

export default function ShowSchools({ schools }) {
  return (
    <div className="container">
      <h1>Schools</h1>
      {schools.length === 0 && <p>No schools found.</p>}

      <div className="grid">
        {schools.map((s) => (
          <div key={s.id} className="card">
            {s.image && <img src={`/schoolImages/${s.image}`} alt={s.name} />}
            <h3>{s.name}</h3>
            <p>{s.address}, {s.city}</p>
          </div>
        ))}
      </div>

      <style jsx>{`
        .container { max-width: 1100px; margin: 2rem auto; padding: 20px; }
        h1 { text-align: center; margin-bottom: 2rem; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
        .card { border: 1px solid #ddd; padding: 10px; border-radius: 8px; background: #f9f9f9; text-align: center; }
        img { max-width: 100%; height: 180px; object-fit: cover; border-radius: 5px; margin-bottom: 10px; }
        h3 { margin: 0.5rem 0; }
        p { color: #555; }
        @media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
