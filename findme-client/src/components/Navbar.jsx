import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      {/* center the inner content to match App.jsx */}
      <div style={styles.container}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <h2 style={styles.logo}>FindMe</h2>
        </Link>

        <div style={styles.links}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/search" style={styles.link}>Search</Link>
          <Link to="/report" style={styles.link}>Report</Link>
          <Link to="/updates" style={styles.link}>Updates</Link>
          <Link to="/about" style={styles.link}>About</Link>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    width: "100%",
    borderBottom: "1px solid #e6e6e6",
    background: "#fff",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },

  // USE THE SAME CENTERED CONTAINER AS App.jsx (maxWidth: 1300px)
  container: {
    width: "100%",
    maxWidth: "1300px",
    margin: "0 auto",
    padding: "0.75rem 2rem", // keeps spacing aligned with page content
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxSizing: "border-box",
  },

  logo: {
    margin: 0,
    color: "#1f2937",
    fontSize: 22,
    fontWeight: 700,
  },

  // allow wrap to avoid pushing links off-screen on smaller widths
  links: {
    display: "flex",
    gap: 18,
    alignItems: "center",
    flexWrap: "wrap",
  },

  link: {
    color: "#374151",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: 15,
  },
};

export default Navbar;
