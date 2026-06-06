import { useState } from "react";

function ColorGame() {
  const questions = [
    {
      color: "red",
      boxColor: "red"
    },
    {
      color: "blue",
      boxColor: "blue"
    },
    {
      color: "green",
      boxColor: "green"
    },
    {
      color: "yellow",
      boxColor: "yellow"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [level, setLevel] = useState("Beginner");
  const [message, setMessage] = useState("");

  const checkAnswer = () => {
    if (
      input.toLowerCase() ===
      questions[current].color
    ) {
      setScore(score + 20);
      setCoins(coins + 10);
      setMessage("🎉 Correct");

      if (score >= 60) {
        setLevel("Intermediate");
      }

      if (
        current <
        questions.length - 1
      ) {
        setCurrent(current + 1);
      }
    } else {
      setMessage("❌ Wrong");
    }

    setInput("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#00c6ff,#0072ff)",
        textAlign: "center",
        padding: "30px",
        color: "white",
      }}
    >
      <h1>🌈 Color World</h1>

      <h2>🏆 Score : {score}</h2>

      <h2>⭐ Coins : {coins}</h2>

      <h2>🚀 Level : {level}</h2>

      <div
        style={{
          background: "white",
          color: "black",
          width: "450px",
          margin: "30px auto",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <h2>Guess The Color</h2>

        <div
          style={{
            width: "200px",
            height: "200px",
            background:
              questions[current].boxColor,
            margin: "20px auto",
            borderRadius: "20px",
          }}
        />

        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Enter Color Name"
          style={{
            padding: "10px",
            width: "250px",
          }}
        />

        <br />
        <br />

        <button
          onClick={checkAnswer}
          style={{
            padding: "12px 25px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "10px",
          }}
        >
          Submit
        </button>

        <h2>{message}</h2>
      </div>
    </div>
  );
}

export default ColorGame;