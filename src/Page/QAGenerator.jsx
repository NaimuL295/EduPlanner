import React, { useState } from "react";


const questionsBank = {
  Easy: [
    { type: "MCQ", question: "What is 2 + 2?", options: ["3", "4", "5"], answer: "4" },
    { type: "TrueFalse", question: "The earth is flat.", answer: "False" },
    { type: "ShortAnswer", question: "Capital of France?", answer: "Paris" },
  ],
  Medium: [
    { type: "MCQ", question: "React is a ___ library.", options: ["Database", "UI", "Backend"], answer: "UI" },
    { type: "TrueFalse", question: "JavaScript is statically typed.", answer: "False" },
    { type: "ShortAnswer", question: "Full form of HTML?", answer: "HyperText Markup Language" },
  ],
  Hard: [
    { type: "MCQ", question: "Which hook is used for side effects in React?", options: ["useState", "useEffect", "useMemo"], answer: "useEffect" },
    { type: "TrueFalse", question: "Node.js is synchronous by default.", answer: "False" },
    { type: "ShortAnswer", question: "Explain React Context.", answer: "Context provides a way to pass data through the component tree without props." },
  ],
};

const QAGenerator = () => {
  const [level, setLevel] = useState("Easy");
  const [currentQuestion, setCurrentQuestion] = useState(null);

  const generateQuestion = () => {
    const questions = questionsBank[level];
    const randomIndex = Math.floor(Math.random() * questions.length);
    setCurrentQuestion(questions[randomIndex]);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">📝 Exam Q&A Generator</h1>

      {/* Level Selection */}
      <div className="mb-4">
        <label className="font-semibold mr-2">Select Level:</label>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="p-2 border rounded"
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
      </div>

      <button
        onClick={generateQuestion}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-6"
      >
        Generate Question
      </button>

      {/* Display Question */}
      {currentQuestion && (
        <div className="bg-white p-4 rounded shadow-md">
          <p className="font-semibold mb-2">Q: {currentQuestion.question}</p>

          {currentQuestion.type === "MCQ" && (
            <ul className="list-disc pl-5">
              {currentQuestion.options.map((opt, idx) => (
                <li key={idx}>{opt}</li>
              ))}
            </ul>
          )}
fd
          {currentQuestion.type === "TrueFalse" && (
            <p>Options: True / False</p>
          )}

          {currentQuestion.type === "ShortAnswer" && (
            <p>Answer: ________</p>
          )}
        </div> 
      )}
    </div>
  );
};

export default QAGenerator;
