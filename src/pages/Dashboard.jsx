import React from "react";

function Dashboard() {
  const score =
    localStorage.getItem("score") || 0;

  const coins =
    localStorage.getItem("coins") || 0;

  const games = [
    {
      name: "🐱 Animal Game",
      color: "#f39c5a",
      path: "/animalgame",
    },
    {
      name: "🏍️ Bike Game",
      color: "#43c6db",
      path: "/bikegame",
    },
    {
      name: "➕ Math Game",
      color: "#59b325",
      path: "/mathgame",
    },
    {
      name: "🧠 Memory Game",
      color: "#8e2de2",
      path: "/memorygame",
    },
    {
      name: "🎨 Color Game",
      color: "#ff5733",
      path: "/colorgame",
    },
    {
      name: "🚀 Brain IQ Game",
      color: "#4b7bec",
      path: "/brainiqgame",
    },
    {
      name: "🔢 Number Sequence",
      color: "#16a085",
      path: "/numbersequencegame",
    },
    {
      name: "✍️ Word Builder",
      color: "#ff4d15",
      path: "/wordbuildergame",
    },
    {
      name: "🔤 Alphabet Game",
      color: "#ff6b6b",
      path: "/alphabetgame",
    },
    {
      name: "🔺 Shape Game",
      color: "#6c5ce7",
      path: "/shapegame",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "15px",
        background:
          "linear-gradient(to right,#5B86E5,#7F53AC)",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "white",
          padding: "15px",
          borderRadius: "15px",
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1>
            Welcome Hari Prasad 🎉
          </h1>

          <h3>
            🏆 Score : {score}
          </h3>

          <h3>
            ⭐ Coins : {coins}
          </h3>

          <h3>
            🥉 Beginner
          </h3>
        </div>

        <div>
          <button
            onClick={() =>
              (window.location.href =
                "/profile")
            }
            style={{
              padding: "10px 15px",
              background: "#4b4ded",
              color: "white",
              border: "none",
              borderRadius: "8px",
              marginRight: "10px",
              cursor: "pointer",
            }}
          >
            Profile
          </button>

          <button
            onClick={() => {
              localStorage.clear();

              window.location.href =
                "/login";
            }}
            style={{
              padding: "10px 15px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Games */}
      <h2
        style={{
          color: "white",
          marginBottom: "15px",
        }}
      >
        🎮 Learning Games
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        {games.map((game, index) => (
          <div
            key={index}
            style={{
              width: "170px",
              padding: "20px",
              borderRadius: "15px",
              background: game.color,
              color: "white",
              textAlign: "center",
              boxShadow:
                "0px 5px 15px rgba(0,0,0,0.3)",
            }}
          >
            <h3>{game.name}</h3>

            <button
              onClick={() =>
                (window.location.href =
                  game.path)
              }
              style={{
                padding: "8px 15px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Play Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;