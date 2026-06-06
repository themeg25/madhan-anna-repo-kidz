import { useEffect, useState } from "react";

function BikeGame() {
  const vehicles = [
    "🚗",
    "🚙",
    "🚚",
    "🚕",
    "🚌",
    "🚓",
    "🚑",
    "🚛",
    "🚜",
  ];

  const [bikeLane, setBikeLane] = useState(1);

  const [obstacleLane, setObstacleLane] =
    useState(
      Math.floor(Math.random() * 3)
    );

  const [obstacleTop, setObstacleTop] =
    useState(0);

  const [vehicle, setVehicle] =
    useState("🚗");

  const [score, setScore] = useState(0);

  const [coins, setCoins] = useState(0);

  const [speed, setSpeed] = useState(12);

  const [level, setLevel] =
    useState("Beginner");

  const [gameOver, setGameOver] =
    useState(false);

  const [bestScore, setBestScore] =
    useState(
      Number(
        localStorage.getItem(
          "bestScore"
        )
      ) || 0
    );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        setBikeLane((prev) =>
          prev > 0 ? prev - 1 : prev
        );
      }

      if (e.key === "ArrowRight") {
        setBikeLane((prev) =>
          prev < 2 ? prev + 1 : prev
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, []);

  useEffect(() => {
    const gameLoop = setInterval(() => {
      setObstacleTop((prev) => {
        if (prev > 550) {
          setScore((s) => s + 10);

          setCoins((c) => c + 5);

          setObstacleLane(
            Math.floor(
              Math.random() * 3
            )
          );

          setVehicle(
            vehicles[
              Math.floor(
                Math.random() *
                  vehicles.length
              )
            ]
          );

          return 0;
        }

        return prev + speed;
      });
    }, 60);

    return () =>
      clearInterval(gameLoop);
  }, [speed]);

  useEffect(() => {
    if (score >= 100) {
      setLevel("Intermediate");
      setSpeed(15);
    }

    if (score >= 250) {
      setLevel("Advanced");
      setSpeed(18);
    }

    if (score >= 500) {
      setLevel("Expert");
      setSpeed(22);
    }
  }, [score]);

  useEffect(() => {
    if (
      obstacleTop > 420 &&
      obstacleTop < 520 &&
      bikeLane === obstacleLane
    ) {
      if (score > bestScore) {
        localStorage.setItem(
          "bestScore",
          score
        );

        setBestScore(score);
      }

      const totalCoins =
        Number(
          localStorage.getItem(
            "coins"
          )
        ) || 0;

      localStorage.setItem(
        "coins",
        totalCoins + coins
      );

      setGameOver(true);
    }
  }, [
    obstacleTop,
    bikeLane,
    obstacleLane,
    score,
    bestScore,
    coins,
  ]);

  const moveLeft = () => {
    if (bikeLane > 0) {
      setBikeLane(bikeLane - 1);
    }
  };

  const moveRight = () => {
    if (bikeLane < 2) {
      setBikeLane(bikeLane + 1);
    }
  };

  if (gameOver) {    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(to right,#ff512f,#dd2476)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          color: "white",
        }}
      >
        <h1>💥 GAME OVER</h1>

        <h2>🏆 Score : {score}</h2>

        <h2>
          🥇 Best Score : {bestScore}
        </h2>

        <h2>⭐ Coins : {coins}</h2>

        <h2>🚀 Level : {level}</h2>

        <button
          onClick={() =>
            window.location.reload()
          }
          style={{
            padding: "15px 30px",
            fontSize: "20px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          🔄 Play Again
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom,#87CEEB,#98FB98)",
        paddingTop: "20px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: "45px",
        }}
      >
        ☁️ ☀️ ☁️
      </div>

      <h1>🏍️ Super Bike Racing</h1>

      <h2>🏆 Score : {score}</h2>

      <h2>
        🥇 Best Score : {bestScore}
      </h2>

      <h2>⭐ Coins : {coins}</h2>

      <h2>⚡ Speed : {speed}</h2>

      <h2>🚀 Level : {level}</h2>

      <div
        style={{
          width: "420px",
          height: "600px",
          background: "#555",
          margin: "20px auto",
          position: "relative",
          overflow: "hidden",
          borderRadius: "20px",
          border: "10px solid white",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "135px",
            top: 0,
            width: "6px",
            height: "100%",
            background:
              "repeating-linear-gradient(white 0px 20px, transparent 20px 40px)",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: "275px",
            top: 0,
            width: "6px",
            height: "100%",
            background:
              "repeating-linear-gradient(white 0px 20px, transparent 20px 40px)",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: "5px",
            top: "50px",
            fontSize: "35px",
          }}
        >
          🌳
        </div>

        <div
          style={{
            position: "absolute",
            right: "5px",
            top: "150px",
            fontSize: "35px",
          }}
        >
          🌳
        </div>

        <div
          style={{
            position: "absolute",
            left: "5px",
            top: "300px",
            fontSize: "35px",
          }}
        >
          🌳
        </div>

        <div
          style={{
            position: "absolute",
            right: "5px",
            top: "450px",
            fontSize: "35px",
          }}
        >
          🌳
        </div>

        <div
          style={{
            position: "absolute",
            top: obstacleTop,
            left:
              obstacleLane * 140 + 40,
            fontSize: "55px",
          }}
        >
          {vehicle}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left:
              bikeLane * 140 + 40,
            fontSize: "65px",
          }}
        >
          🏍️
        </div>
      </div>

      <button
        onClick={moveLeft}
        style={{
          padding: "15px",
          margin: "10px",
          fontSize: "25px",
          borderRadius: "10px",
          border: "none",
        }}
      >
        ⬅️
      </button>

      <button
        onClick={moveRight}
        style={{
          padding: "15px",
          margin: "10px",
          fontSize: "25px",
          borderRadius: "10px",
          border: "none",
        }}
      >
        ➡️
      </button>

      <h3>
        ⌨️ Use Keyboard Arrow Keys
      </h3>
    </div>
  );
}

export default BikeGame;