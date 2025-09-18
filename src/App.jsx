import React, { useState, useEffect, useRef } from "react";
import "./App.css"; // Import custom styles


export default function KidsMathPracticeApp() {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [question, setQuestion] = useState({});
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [difficulty, setDifficulty] = useState("easy");
  const [operation, setOperation] = useState("mixed");
  const [roundSummary, setRoundSummary] = useState([]);
  const [highScores, setHighScores] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [inputName, setInputName] = useState("");
  const inputRef = useRef(null);


  // Timer
  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) {
      endGame();
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);


  // Generate Question
  const generateQuestion = () => {
    const ranges = {
      easy: [1, 10],
      medium: [1, 20],
      hard: [1, 50],
    };
    const [min, max] = ranges[difficulty];
    let num1 = Math.floor(Math.random() * (max - min + 1)) + min;
    let num2 = Math.floor(Math.random() * (max - min + 1)) + min;
    const operations =
      operation === "mixed" ? ["+", "-", "×", "÷"] : [operation];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let questionText, correctAnswer;
    switch (op) {
      case "+":
        questionText = `${num1} + ${num2}`;
        correctAnswer = num1 + num2;
        break;
      case "-":
        // Ensure the result is not negative for simplicity
        if (num1 < num2) [num1, num2] = [num2, num1];
        questionText = `${num1} - ${num2}`;
        correctAnswer = num1 - num2;
        break;
      case "×":
        questionText = `${num1} × ${num2}`;
        correctAnswer = num1 * num2;
        break;
      case "÷":
        const product = num1 * num2;
        questionText = `${product} ÷ ${num1}`;
        correctAnswer = num2;
        break;
      default:
        questionText = `${num1} + ${num2}`;
        correctAnswer = num1 + num2;
    }
    setQuestion({ text: questionText, answer: correctAnswer });
  };


  // Start Game
  const startGame = () => {
    if (!playerName) {
      alert("Please enter your name first!");
      return;
    }
    setScore(0);
    setStreak(0);
    setTimeLeft(60);
    setRoundSummary([]);
    setFeedback("");
    setIsRunning(true);
    generateQuestion();
    inputRef.current?.focus();
  };


  // End Game
  const endGame = () => {
    setIsRunning(false);
    setFeedback(`Time's up! Final Score: ${score}`);
    const newHighScores = [...highScores, { name: playerName, score }];
    newHighScores.sort((a, b) => b.score - a.score);
    setHighScores(newHighScores.slice(0, 5));
  };


  // Handle Answer
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!answer.trim()) return;
    const isCorrect = parseInt(answer) === question.answer;
    const summaryItem = {
      q: question.text,
      a: question.answer,
      yourAnswer: answer,
      correct: isCorrect,
    };
    setRoundSummary([summaryItem, ...roundSummary]);
    if (isCorrect) {
      setScore(score + 10);
      setStreak(streak + 1);
      setFeedback("✅ Correct! Great job!");
    } else {
      setStreak(0);
      setFeedback(`❌ Oops! The correct answer was ${question.answer}`);
    }
    setAnswer("");
    generateQuestion();
    inputRef.current?.focus();
  };


  return (
    <div className="min-h-screen">
      <div className="app-container">
        {/* Header */}
        <div className="flex-between">
          <h1>🎯 Kids Math Practice</h1>
          <div className="scoreboard">
            <span>⭐ Score: {score}</span>
            <span>🔥 Streak: {streak}</span>
            <span>⏱️ Time: {timeLeft}s</span>
          </div>
        </div>
        {/* Player Name */}
        {!playerName && (
          <div className="mt-4">
            <input
              type="text"
              placeholder="Enter your name..."
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
            />
            <button
              className="btn-main ml-2"
              onClick={() => {
                if (inputName.trim()) setPlayerName(inputName.trim());
              }}
            >
              Save
            </button>
          </div>
        )}
        {/* Settings */}
        <div className="settings">
          <h3>⚙️ Settings</h3>
          <label>
            Difficulty:{" "}
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              disabled={isRunning}
            >
              <option value="easy">Easy (1-10)</option>
              <option value="medium">Medium (1-20)</option>
              <option value="hard">Hard (1-50)</option>
            </select>
          </label>
          <label className="ml-4">
            Operation:{" "}
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value)}
              disabled={isRunning}
            >
              <option value="mixed">Mixed</option>
              <option value="+">Addition</option>
              <option value="-">Subtraction</option>
              <option value="×">Multiplication</option>
              <option value="÷">Division</option>
            </select>
          </label>
        </div>
        {/* Game Area */}
        {isRunning ? (
          <div className="mt-6">
            <div className="question-box">{question.text}</div>
            <form onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="number"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Your answer..."
              />
              <button type="submit" className="btn-green ml-2">
                Submit
              </button>
            </form>
            {feedback && (
              <p className={feedback.includes("Correct") ? "correct" : "wrong"}>
                {feedback}
              </p>
            )}
          </div>
        ) : (
          <div className="mt-6">
            <button className="btn-main" onClick={startGame}>
              ▶️ Start Game
            </button>
            {feedback && <p className="mt-2">{feedback}</p>}
          </div>
        )}
        <div className="flex-halves">
          {/* Round Summary */}
          {roundSummary.length > 0 && !isRunning && (
            <div className="summary">
              <h3>📊 Round Summary</h3>
              {roundSummary.map((item, i) => (
                <div
                  key={i}
                  className={`summary-item ${
                    item.correct ? "correct" : "wrong"
                  }`}
                >
                  <span>
                    {item.q} = {item.a}
                  </span>
                  <span>Your Answer: {item.yourAnswer}</span>
                </div>
              ))}
            </div>
          )}
          {/* High Scores */}
          {highScores.length > 0 && (
            <div className="highscores">
              <h3>🏆 High Scores</h3>
              <ol>
                {highScores.map((hs, i) => (
                  <li key={i}>
                    {i + 1}. {hs.name}: {hs.score}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

