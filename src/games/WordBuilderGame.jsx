import { useState } from "react";

function WordBuilderGame() {
  const words = [
    {
      word: "DOG",
      letters: ["G", "D", "O"]
    },
    {
      word: "CAT",
      letters: ["T", "C", "A"]
    },
    {
      word: "SUN",
      letters: ["N", "S", "U"]
    }
  ];

  const [currentWord, setCurrentWord] =
    useState(0);

  const [answer, setAnswer] = useState("");

  const [score, setScore] = useState(0);

  const [coins, setCoins] = useState(0);

  const [level, setLevel] =
    useState("Beginner");

  const [message, setMessage] =
    useState("");

  const game = words[currentWord];

  const checkAnswer = () => {
    if (
      answer.toUpperCase() === game.word
    ) {
      setScore(score + 20);

      setCoins(coins + 10);

      setMessage("🎉 Correct");

      if (score >= 50) {
        setLevel("Intermediate");
      }

      if (
        currentWord <
        words.length - 1
      ) {
        setCurrentWord(
          currentWord + 1
        );
      }
    } else {
      setMessage("❌ Wrong");
    }

    setAnswer("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#8E2DE2,#4A00E0)",
        textAlign: "center",
        padding: "30px",
        color: "white"
      }}
    >
      <h1>📚 Word Builder</h1>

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
        <h2>
          Arrange These Letters
        </h2>

        <h1>
          {game.letters.join(" - ")}
        </h1>

        <input
          value={answer}
          onChange={(e) =>
            setAnswer(e.target.value)
          }
          placeholder="Enter Word"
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

export default WordBuilderGame;