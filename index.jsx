import Link from "next/link";

export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to School Management App</h1>
      <p style={styles.subtitle}>Use the navigation below to manage schools:</p>
      <nav style={styles.nav}>
        <Link href="/addSchool" style={styles.link}>Add School</Link>
        <Link href="/showSchools" style={styles.link}>Show Schools</Link>
      </nav>
    </div>
  );
}

// Inline styles
const styles = {
  container: {
    fontFamily: "'Arial', sans-serif",
    padding: "50px 20px",
    textAlign: "center",
    backgroundColor: "#f7f9fc",
    minHeight: "100vh",
  },
  title: {
    fontSize: "2.5rem",
    color: "#333",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#666",
    marginBottom: "30px",
  },
  nav: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  link: {
    padding: "10px 20px",
    backgroundColor: "#0070f3",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px",
    transition: "background-color 0.3s ease",
  },
  linkHover: {
    backgroundColor: "#005bb5",
  },
};
