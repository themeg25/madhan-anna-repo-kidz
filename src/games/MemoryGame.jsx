import { useState } from "react";

function MemoryGame() {
  const [cards] = useState([
    "🐶", "🐱", "🐶", "🐱"
  ]);

  const [selected, setSelected] = useState([]);

  const [score, setScore] = useState(0);

  const [message, setMessage] = useState("");

  const handleClick = (emoji, index) => {
    if (selected.length === 2) return;

    const newSelected = [...selected, { emoji, index }];

    setSelected(newSelected);

    if (newSelected.length === 2) {
      if (
        newSelected[0].emoji ===
        newSelected[1].emoji
      ) {
        setScore(score + 10);
        setMessage("🎉 Match Found");
      } else {
        setMessage("❌ Not Match");
      }

      setTimeout(() => {
        setSelected([]);
      }, 1000);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#667eea,#764ba2)",
        padding: "30px",
        textAlign: "center",
      }}
    >
      <h1>🧠 Memory Match Game</h1>

      <h2>🏆 Score : {score}</h2>

      <h2>{message}</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(2,150px)",
          justifyContent: "center",
          gap: "20px",
          marginTop: "50px",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() =>
              handleClick(card, index)
            }
            style={{
              background: "white",
              height: "150px",
              borderRadius: "20px",
              fontSize: "60px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            {selected.find(
              (item) => item.index === index
            )
              ? card
              : "❓"}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MemoryGame;