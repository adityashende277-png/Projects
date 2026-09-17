import { useState } from "react";
import "./App.css";

const choices = ["Stone", "Paper", "Scissor"];

const emojiMap = {
  Stone: "🪨",
  Paper: "📄",
  Scissor: "✂️",
};

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getResult(userChoice, computerChoice) {
  if (userChoice === computerChoice) return "Draw!";
  if (
    (userChoice === "Stone" && computerChoice === "Scissor") ||
    (userChoice === "Paper" && computerChoice === "Stone") ||
    (userChoice === "Scissor" && computerChoice === "Paper")
  ) {
    return "You Win!";
  }
  return "Computer Wins!";
}

function App() {
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const playGame = (choice) => {
    const computer = getComputerChoice();
    const gameResult = getResult(choice, computer);

    setUserChoice(choice);
    setComputerChoice(computer);
    setResult(gameResult);

    if (gameResult === "You Win!") {
      setUserScore((prev) => prev + 1);
    } else if (gameResult === "Computer Wins!") {
      setComputerScore((prev) => prev + 1);
    }
  };

  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setUserScore(0);
    setComputerScore(0);
  };

  return (
    <div className="app">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="container">
        <header className="header">
          <h1 className="title">Stone Paper Scissor</h1>
          <p className="subtitle">Choose your weapon and battle the AI!</p>
        </header>

        <div className="scoreboard">
          <div className="score-item">
            <span className="score-value wins">{userScore}</span>
            <span className="score-label">You</span>
          </div>
          <div className="score-divider" />
          <div className="score-item">
            <span className="score-value losses">{computerScore}</span>
            <span className="score-label">CPU</span>
          </div>
        </div>

        <div className="arena">
          <div className="side player-side">
            <p className="side-label">You</p>
            <div className={`choice-display ${userChoice ? "has-choice" : ""}`}>
              {userChoice ? (
                <span className="choice-emoji">{emojiMap[userChoice]}</span>
              ) : (
                <span className="choice-placeholder">?</span>
              )}
            </div>
          </div>

          <div className="vs-section">
            {result ? (
              <div
                className={`result-badge ${
                  result === "You Win!"
                    ? "result-win"
                    : result === "Computer Wins!"
                    ? "result-lose"
                    : "result-draw"
                }`}
              >
                {result === "You Win!" && "🎉 You Win!"}
                {result === "Computer Wins!" && "💀 CPU Wins!"}
                {result === "Draw!" && "🤝 Draw!"}
              </div>
            ) : (
              <span className="vs-text">VS</span>
            )}
          </div>

          <div className="side computer-side">
            <p className="side-label">CPU</p>
            <div className={`choice-display ${computerChoice ? "has-choice" : ""}`}>
              {computerChoice ? (
                <span className="choice-emoji">{emojiMap[computerChoice]}</span>
              ) : (
                <span className="choice-placeholder">?</span>
              )}
            </div>
          </div>
        </div>

        <div className="choices">
          {choices.map((choice) => (
            <button
              key={choice}
              className={`choice-btn ${userChoice === choice ? "selected" : ""}`}
              onClick={() => playGame(choice)}
              aria-label={`Choose ${choice}`}
            >
              <span className="choice-btn-emoji">{emojiMap[choice]}</span>
              <span className="choice-btn-label">{choice}</span>
            </button>
          ))}
        </div>

        <button className="reset-btn" onClick={resetGame}>
          Reset Game
        </button>
      </div>
    </div>
  );
}

export default App;
