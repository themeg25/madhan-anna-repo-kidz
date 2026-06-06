import { useState } from "react";

function AnimalGame() {
  const animals = [
    { emoji: "🦁", answer: "lion", hint: "King of Jungle" },
    { emoji: "🐘", answer: "elephant", hint: "Big Animal with Trunk" },
    { emoji: "🐶", answer: "dog", hint: "Man's Best Friend" },
    { emoji: "🐱", answer: "cat", hint: "Loves Milk" },
    { emoji: "🐯", answer: "tiger", hint: "National Animal of India" },
    { emoji: "🐵", answer: "monkey", hint: "Loves Banana" },
    { emoji: "🦒", answer: "giraffe", hint: "Longest Neck" },
    { emoji: "🐻", answer: "bear", hint: "Loves Honey" },
    { emoji: "🦓", answer: "zebra", hint: "Black and White Stripes" },
    { emoji: "🐼", answer: "panda", hint: "Black and White Animal" },
  ];

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [message, setMessage] = useState("");

  const current = animals[index];

  const checkAnswer = () => {
    if (
      input.toLowerCase().trim() ===
      current.answer
    ) {
      const newScore = score + 10;
      const newCoins = coins + 5;

      setScore(newScore);
      setCoins(newCoins);

      localStorage.setItem(
        "score",
        newScore
      );

      localStorage.setItem(
        "coins",
        newCoins
      );

      setMessage("✅ Correct Answer");

      if (index < animals.length - 1) {
        setIndex(index + 1);
      } else {
        setMessage(
          "🎉 Game Completed!"
        );
      }
    } else {
      setMessage("❌ Wrong Answer");
    }

    setInput("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#36D1DC,#5B86E5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          width: "450px",
          textAlign: "center",
        }}
      >
        <h1>🐾 Animal Game</h1>

        <h2>🏆 Score : {score}</h2>

        <h2>⭐ Coins : {coins}</h2>

        <h1
          style={{
            fontSize: "100px",
          }}
        >
          {current.emoji}
        </h1>

        <h3>
          💡 Hint : {current.hint}
        </h3>

        <input
          type="text"
          placeholder="Enter Animal Name"
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          style={{
            width: "90%",
            padding: "12px",
            borderRadius: "10px",
            border:
              "1px solid #ccc",
          }}
        />

        <br />
        <br />

        <button
          onClick={checkAnswer}
          style={{
            padding: "12px 30px",
            background: "#36D1DC",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          Submit
        </button>

        <h2>{message}</h2>
      </div>
    </div>
  );
}

export default AnimalGame;