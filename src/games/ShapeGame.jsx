import { useState } from "react";

function ShapeGame() {
  const questions = [
    {
      shape: "⭕",
      answer: "circle"
    },
    {
      shape: "🔺",
      answer: "triangle"
    },
    {
      shape: "🟦",
      answer: "square"
    },
    {
      shape: "⭐",
      answer: "star"
    }
  ];

  const [current, setCurrent] = useState(0);

  const [input, setInput] = useState("");

  const [score, setScore] = useState(0);

  const [coins, setCoins] = useState(0);

  const [message, setMessage] = useState("");

  const [level, setLevel] =
    useState("Beginner");

  const checkAnswer = () => {
    if (
      input.toLowerCase() ===
      questions[current].answer
    ) {
      setScore(score + 20);

      setCoins(coins + 10);

      setMessage("✅ Correct");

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
          "linear-gradient(to right,#ff9966,#ff5e62)",
        textAlign: "center",
        padding: "30px",
        color: "white"
      }}
    >
      <h1>🔺 Shape Master</h1>

      <h2>🏆 Score : {score}</h2>

      <h2>⭐ Coins : {coins}</h2>

      <h2>🚀 Level : {level}</h2>

      <div
        style={{
          background: "white",
          color: "black",
          width: "400px",
          margin: "30px auto",
          padding: "30px",
          borderRadius: "20px"
        }}
      >
        <h1
          style={{
            fontSize: "120px"
          }}
        >
          {questions[current].shape}
        </h1>

        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Enter Shape Name"
          style={{
            padding: "10px",
            width: "250px"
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
            borderRadius: "10px"
          }}
        >
          Submit
        </button>

        <h2>{message}</h2>
      </div>
    </div>
  );
}

export default ShapeGame;