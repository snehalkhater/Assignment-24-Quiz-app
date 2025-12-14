import React, { useState } from 'react'
import './App.css'
import { ArrowBigRightDash } from 'lucide-react';
import questions from './Questions';
import toast, { Toaster } from 'react-hot-toast';

const startIndex = 0;
const endIndex = questions.length - 10;
const randomIndex = Math.floor(Math.random() * (endIndex - startIndex + 1)) + startIndex;

const questionSet = questions.slice(randomIndex, randomIndex + 10);

function App() {


  const [questionIndex, setQuestionIndex] = useState(0);

  const currentQuestion = questionSet[questionIndex];

  const checkAnswer = (selectedOption, idx) => {
    if (selectedOption === currentQuestion.answer) {
      toast.success("Correct Answer!");
      setOptionStyle({
        ...optionStyle,
        [idx]: { backgroundColor: "lightgreen" },
      });
    } else {
      toast.error("Wrong Answer. The correct answer is " + currentQuestion.answer);
      setOptionStyle({
        ...optionStyle,
        [idx]: { backgroundColor: "lightcoral" },
      });
    }
  };

  const [optionStyle, setOptionStyle] = useState({
    0: {},
    1: {},
    2: {},
    3: {},
    4: {},

  });

  return (
    <div className='quiz-container'>
      <h2 className='app-heading'>Quiz App</h2>
      <p className='app-subheading'>Solve the Programming Question Quiz</p>
      <p className='question-no'>Question: {questionIndex + 1}</p>
      <p className='question-text'>{currentQuestion.question}</p>

      <div className='options-wrapper'>
        {currentQuestion.options.map((option, idx) => (
          <div key={idx}
            className='option-card'
            onClick={() => {
              checkAnswer(option, idx);
            }}
            style={optionStyle[idx]}
          >
            {option}
          </div>
        ))}
      </div>


      <ArrowBigRightDash
        className='next-icon'
        onClick={() => {
          if (questionIndex < questionSet.length - 1) {
            setQuestionIndex(questionIndex + 1);
            setOptionStyle({
              0: {},
              1: {},
              2: {},
              3: {},
              4: {},
            })
          }
        }}
      />
      <Toaster />
    </div>
  );
}

export default App