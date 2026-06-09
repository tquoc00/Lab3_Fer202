import React, { Component } from 'react';
import Question from './Question';
import Score from './Score';

class QuizApp extends Component {
  constructor(props) {
    super(props);
   
    this.state = {
      questions: [
        {
          id: 1,
          question: "What is the capital of France?",
          options: ["Paris", "London", "Berlin", "Madrid"],
          answer: "Paris"
        },
        {
          id: 2,
          question: "What is the largest planet in our solar system?",
          options: ["Jupiter", "Saturn", "Mars", "Earth"],
          answer: "Jupiter"
        }
        
      ],
      currentQuestion: 0,
      score: 0,
      quizEnd: false
    };
  }

 
  handleAnswer = (selectedOption) => {
    const { questions, currentQuestion, score } = this.state;

    
    let newScore = score;
    if (selectedOption === questions[currentQuestion].answer) {
      newScore = score + 1; 
    }

    
    const nextQuestion = currentQuestion + 1;
    
    
    if (nextQuestion < questions.length) {
      this.setState({
        currentQuestion: nextQuestion,
        score: newScore
      });
    } 
    
    else {
      this.setState({
        score: newScore,
        quizEnd: true
      });
    }
  }

  render() {
    const { questions, currentQuestion, score, quizEnd } = this.state;

    return (
      <div>
        {}
        {quizEnd ? (
          <Score score={score} />
        ) : (
          <Question
            currentQuestionIndex={currentQuestion}
            questionData={questions[currentQuestion]}
            handleAnswer={this.handleAnswer}
          />
        )}
      </div>
    );
  }
}

export default QuizApp;