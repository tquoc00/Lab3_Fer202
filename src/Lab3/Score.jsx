import React from 'react';

const Score = ({ score }) => {
  return (
    <div className="container mt-4">
      <h1 className="fw-bold" style={{ fontSize: '3rem' }}>Quiz Ended</h1>
      <h2 className="fw-bold" style={{ fontSize: '2.5rem' }}>Your Score: {score}</h2>
    </div>
  );
};

export default Score;