import { useState } from "react";

function PuzzleGame() {
  const [numbers, setNumbers] = useState([
    3, 1, 4, 2,
  ]);

  const [message, setMessage] = useState("");

  const [coins, setCoins] = useState(0);

  const [stars, setStars] = useState(0);

  const checkPuzzle = () => {
    const correct =
      JSON.stringify(numbers) ===
      JSON.stringify([1, 2, 3, 4]);

    if (correct) {
      setMessage("🎉 Puzzle Solved!");
      setCoins(coins + 20);
      setStars(stars + 1);
    } else {
      setMessage("❌ Try Again");
    }
  };

  const moveLeft = (index) => {
    if (index === 0) return;

    const newNumbers = [...numbers];

    [newNumbers[index], newNumbers[index - 1]] =
      [newNumbers[index - 1], newNumbers[index]];

    setNumbers(newNumbers);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#FF9A8B,#FF6A88,#FF99AC)",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1>🧩 Puzzle Master</h1>

      <h2>⭐ Coins : {coins}</h2>

      <h2>🌟 Stars : {stars}</h2>

      <p>
        Arrange numbers in order:
        1 → 2 → 3 → 4
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "30px",
        }}
      >
        {numbers.map((num, index) => (
          <div key={index}>
            <div
              style={{
                width: "80px",
                height: "80px",
                background: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "30px",
                fontWeight: "bold",
                borderRadius: "15px",
              }}
            >
              {num}
            </div>

            <button
              onClick={() => moveLeft(index)}
              style={{
                marginTop: "10px",
                padding: "8px",
              }}
            >
              ⬅ Move
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={checkPuzzle}
        style={{
          marginTop: "40px",
          padding: "15px 25px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "10px",
          fontSize: "18px",
        }}
      >
        Check Puzzle
      </button>

      <h2>{message}</h2>
    </div>
  );
}

export default PuzzleGame;