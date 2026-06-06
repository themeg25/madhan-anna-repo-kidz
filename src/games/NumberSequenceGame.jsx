import { useState } from "react";

function NumberSequenceGame() {
  const questions = [
    {
      sequence: "1, 2, ?, 4, 5",
      answer: "3",
    },
    {
      sequence: "10, 20, ?, 40, 50",
      answer: "30",
    },
    {
      sequence: "2, 4, 6, ?, 10",
      answer: "8",
    },
    {
      sequence: "5, 10, 15, ?, 25",
      answer: "20",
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
      input === questions[current].answer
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
      setMessage("❌ Wrong Answer");
    }

    setInput("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#f7971e,#ffd200)",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1>🔢 Number Sequence Game</h1>

      <h2>🏆 Score : {score}</h2>

      <h2>⭐ Coins : {coins}</h2>

      <h2>🚀 Level : {level}</h2>

      <div
        style={{
          background: "white",
          width: "450px",
          margin: "30px auto",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <h1>
          {questions[current].sequence}
        </h1>

        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Enter Missing Number"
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

export default NumberSequenceGame;