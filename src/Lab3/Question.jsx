import React from 'react';

const Question = ({ currentQuestionIndex, questionData, handleAnswer }) => {
  return (
    <div className="container mt-4">
      {/* Hiển thị thứ tự câu hỏi */}
      <h1 className="fw-bold">Question {currentQuestionIndex + 1}</h1>
      
      {/* Hiển thị nội dung câu hỏi */}
      <h2 className="mb-4">{questionData.question}</h2>
      
      {/* Hiển thị danh sách đáp án */}
      <div className="list-group">
        {questionData.options.map((option, index) => (
          <button
            key={index}
            className="list-group-item list-group-item-action text-primary text-decoration-underline fs-5"
            onClick={(e) => {
              e.target.blur(); 
              handleAnswer(option);
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;