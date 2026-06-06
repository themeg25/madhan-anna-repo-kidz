import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        background: "#2C3E50",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
      }}
    >
      <h2>🎮 Kids Learning World</h2>

      <div>
        <button style={btn}>⭐ 250</button>

        <button style={btn}>🏆 5</button>

        <button style={btn}>🔥 7</button>

        <Link to="/">
          <button style={btn}>Logout</button>
        </Link>
      </div>
    </div>
  );
}

const btn = {
  marginLeft: "10px",
  padding: "10px",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
};

export default Navbar;