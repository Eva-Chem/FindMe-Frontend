import { Link } from "react-router-dom";

function PersonCard({ person }) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "1rem",
        background: "#fff",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        transition: "0.2s",
      }}
    >
      {/* Placeholder photo */}
      <div
        style={{
          width: "100%",
          height: "160px",
          background: "#f3f4f6",
          borderRadius: "6px",
          marginBottom: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#9ca3af",
        }}
      >
        Photo
      </div>

      <h2 style={{ fontWeight: 600, fontSize: "1.1rem", marginBottom: "0.5rem" }}>
        {person.name}
      </h2>

      <p style={{ fontSize: "0.9rem", color: "#4b5563", marginBottom: "0.25rem" }}>
        <strong>Last Seen:</strong> {person.last_seen}
      </p>

      <p style={{ fontSize: "0.9rem", color: "#6b7280", marginBottom: "1rem" }}>
        Status: Missing
      </p>

      <Link
        to={`/person/${person.id}`}
        style={{
          display: "inline-block",
          padding: "0.5rem 1rem",
          background: "#2563eb",
          color: "white",
          borderRadius: "6px",
          textDecoration: "none",
          fontSize: "0.9rem",
        }}
      >
        View Details
      </Link>
    </div>
  );
}

export default PersonCard;

