import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      {/* NAVBAR — full width */}
      <Navbar />

      {/* MAIN CONTENT — centered & responsive */}
      <main
        style={{
          width: "100%",
          padding: "2rem clamp(1rem, 4vw, 3rem)", // responsive padding
          background: "#fafafa",
          boxSizing: "border-box",
          minHeight: "calc(100vh - 160px)",
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>

      {/* FOOTER — full width */}
      <footer
        style={{
          width: "100%",
          padding: "1rem",
          textAlign: "center",
          borderTop: "1px solid #e5e7eb",
          fontSize: "14px",
          color: "#6b7280",
          background: "#fafafa",
          boxSizing: "border-box",
        }}
      >
        © {new Date().getFullYear()} FindMe
      </footer>
    </Router>
  );
}

export default App;
