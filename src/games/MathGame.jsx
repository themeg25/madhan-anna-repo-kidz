import { useState, useEffect } from "react";

function MathGame() {
  const [num1, setNum1] = useState(
    Math.floor(Math.random() * 10)
  );

  const [num2, setNum2] = useState(
    Math.floor(Math.random() * 10)
  );

  const [answer, setAnswer] = useState("");

  const [score, setScore] = useState(0);

  const [coins, setCoins] = useState(0);

  const [level, setLevel] = useState("Beginner");

  const [timer, setTimer] = useState(60);

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [timer]);

  const nextQuestion = () => {
    setNum1(Math.floor(Math.random() * 20));
    setNum2(Math.floor(Math.random() * 20));
    setAnswer("");
  };

  const checkAnswer = () => {
    const correctAnswer = num1 + num2;

    if (Number(answer) === correctAnswer) {
      const newScore = score + 10;
      const newCoins = coins + 5;

      setScore(newScore);
      setCoins(newCoins);

      setMessage("✅ Correct");

      if (newScore >= 100) {
        setLevel("Advanced");
      } else if (newScore >= 50) {
        setLevel("Intermediate");
      }

      nextQuestion();
    } else {
      setMessage("❌ Wrong Answer");
    }
  };

  if (timer === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px"
        }}
      >
        <h1>⏰ Game Over</h1>

        <h2>Final Score: {score}</h2>

        <h2>Coins Earned: {coins}</h2>

        <button
          onClick={() => window.location.reload()}
        >
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#ff9a9e,#fad0c4)",
        padding: "30px",
        textAlign: "center"
      }}
    >
      <h1>🧮 Math Adventure</h1>

      <h2>⏰ Timer: {timer}</h2>

      <h2>⭐ Coins: {coins}</h2>

      <h2>🏆 Score: {score}</h2>

      <h2>🚀 Level: {level}</h2>

      <div
        style={{
          background: "white",
          width: "400px",
          margin: "20px auto",
          padding: "30px",
          borderRadius: "20px"
        }}
      >
        <h1>
          {num1} + {num2} = ?
        </h1>

        <input
          value={answer}
          onChange={(e) =>
            setAnswer(e.target.value)
          }
          placeholder="Enter Answer"
          style={{
            padding: "10px",
            width: "200px"
          }}
        />

        <br />
        <br />

        <button
          onClick={checkAnswer}
          style={{
            padding: "10px 20px",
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

export default MathGame;