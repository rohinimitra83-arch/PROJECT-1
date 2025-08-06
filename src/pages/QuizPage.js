



import React, { useState } from 'react';

const sampleQuestion = {
  question: "What is the capital of France?",
  options: ["Berlin", "Madrid", "Paris", "Rome"],
  answer: "Paris"
};

const QuizPage = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6 flex flex-col items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-4">{sampleQuestion.question}</h1>
        
        <div className="space-y-3">
          {sampleQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => setSelectedOption(option)}
              className={`w-full px-4 py-2 border rounded-md text-left
                ${selectedOption === option ? "bg-blue-200 border-blue-500" : "bg-gray-100"}
              `}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>

        {submitted && (
          <div className="mt-4 text-lg">
            {selectedOption === sampleQuestion.answer ? (
              <span className="text-green-600">Correct!</span>
            ) : (
              <span className="text-red-600">Incorrect. The correct answer is {sampleQuestion.answer}.</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizPage;
