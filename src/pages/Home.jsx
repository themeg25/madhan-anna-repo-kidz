import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          textAlign: "center",
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0px 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            color: "#ff6b6b",
            fontSize: "60px",
            marginBottom: "10px",
          }}
        >
          🎮 Kids Learning World
        </h1>

        <h2
          style={{
            color: "#333",
            marginBottom: "30px",
          }}
        >
          Learn While Playing 🚀
        </h2>

        <Link to="/login">
          <button
            style={{
              background: "#4CAF50",
              color: "white",
              padding: "12px 25px",
              border: "none",
              borderRadius: "10px",
              marginRight: "15px",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            Login
          </button>
        </Link>

        <Link to="/register">
          <button
            style={{
              background: "#ff9800",
              color: "white",
              padding: "12px 25px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;