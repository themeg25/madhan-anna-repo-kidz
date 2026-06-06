import { useState } from "react";

function BrainIQGame() {
  const questions = [
    {
      question: "2, 4, 6, 8, ?",
      answer: "10",
    },
    {
      question: "1, 3, 5, 7, ?",
      answer: "9",
    },
    {
      question: "10, 20, 30, ?, 50",
      answer: "40",
    },
    {
      question: "5 + 5 × 2 = ?",
      answer: "15",
    },
    {
      question: "Which is bigger? 50 or 100",
      answer: "100",
    },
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
      questions[current].answer.toLowerCase()
    ) {
      setScore(score + 25);
      setCoins(coins + 15);
      setMessage("🎉 Correct Answer");

      if (score >= 75) {
        setLevel("Intermediate");
      }

      if (score >= 150) {
        setLevel("Advanced");
      }

      if (
        current <
        questions.length - 1
      ) {
        setCurrent(current + 1);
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
          "linear-gradient(to right,#4A00E0,#8E2DE2)",
        textAlign: "center",
        padding: "30px",
        color: "white",
      }}
    >
      <h1>🚀 Brain IQ Challenge</h1>

      <h2>🏆 Score : {score}</h2>

      <h2>⭐ Coins : {coins}</h2>

      <h2>🚀 Level : {level}</h2>

      <div
        style={{
          background: "white",
          color: "black",
          width: "500px",
          margin: "30px auto",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <h2>Question</h2>

        <h1>
          {questions[current].question}
        </h1>

        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Enter Answer"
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

export default BrainIQGame;