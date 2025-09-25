import React, { useEffect, useState } from 'react'
import Results from './Results'

const quizData = [
  {
    question: 'Biến nào sau đây là hợp lệ trong JavaScript?',
    options: ['1variable', '_variable', 'var-iable', 'var iable'],
    answer: '_variable',
  },
  {
    question:
      'Phương thức nào được sử dụng để thêm một phần tử vào cuối mảng trong JavaScript?',
    options: ['push()', 'pop()', 'shift()', 'unshift()'],
    answer: 'push()',
  },
  {
    question: 'Từ khóa nào được sử dụng để khai báo hằng số trong JavaScript?',
    options: ['const', 'let', 'var', 'final'],
    answer: 'const',
  },
  {
    question: 'Kiểu dữ liệu nào KHÔNG tồn tại trong JavaScript?',
    options: ['string', 'boolean', 'integer', 'undefined'],
    answer: 'integer',
  },
  {
    question: 'Phương thức nào được sử dụng để chọn một phần tử HTML bằng ID?',
    options: [
      'getElementById()',
      'querySelector()',
      'getElementsByClassName()',
      'getElementsByTagName()',
    ],
    answer: 'getElementById()',
  },
  {
    question:
      'Hook nào được sử dụng để quản lý state trong React functional component?',
    options: ['useState', 'useEffect', 'useContext', 'useReducer'],
    answer: 'useState',
  },
  {
    question:
      'Toán tử nào được sử dụng để so sánh nghiêm ngặt trong JavaScript?',
    options: ['==', '===', '!=', '!=='],
    answer: '===',
  },
  {
    question:
      'Phương thức nào được sử dụng để lặp qua tất cả các phần tử của mảng?',
    options: ['forEach()', 'for...in', 'for...of', 'Tất cả đáp án trên'],
    answer: 'Tất cả đáp án trên',
  },
  {
    question: 'Event nào được kích hoạt khi người dùng click vào một phần tử?',
    options: ['onmouseover', 'onclick', 'onkeypress', 'onload'],
    answer: 'onclick',
  },
  {
    question:
      'CSS property nào được sử dụng để thay đổi màu nền của một phần tử?',
    options: ['color', 'background-color', 'border-color', 'text-color'],
    answer: 'background-color',
  },
]

const Quiz = () => {
  const [optionSelected, setOptionSelected] = useState('')
  const [userAnswers, setUserAnswers] = useState(
    Array.from({ length: quizData.length }, () => null),
  )
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)

  useEffect(() => {
    // const answer = Number(userAnswers[currentQuestion])
    const answer = userAnswers[currentQuestion]
    const pastOptionSelected = quizData[currentQuestion].options[answer]
    // nếu đã chọn đáp án rồi
    if (pastOptionSelected !== undefined) {
      setOptionSelected(pastOptionSelected)
    } else {
      // nếu chưa chọn đáp án nào
      setOptionSelected('')
    }
  }, [currentQuestion, userAnswers])

  useEffect(() => {
    const score = userAnswers.reduce((acc, answerIndex, i) => {
      if (answerIndex !== null) {
        const selectedAnswer = quizData[i].options[answerIndex]
        if (selectedAnswer === quizData[i].answer) {
          return acc + 1
        }
      }
      return acc
    }, 0)
    setScore(score)
  }, [userAnswers])

  const handleSelectedOption = (option, index) => {
    setOptionSelected(option)
    // xử lý dối với mảng
    // 1. luôn tạo mảng copy mới
    // 2. cập nhật trên mảng copy
    // 3. set lại và state
    const newUserAnswers = [...userAnswers]
    newUserAnswers[currentQuestion] = index
    setUserAnswers(newUserAnswers)

    console.log(userAnswers)
  }

  const handleNextQuestion = () => {
    if (currentQuestion === quizData.length - 1) {
      setIsSubmitted(true)
    } else {
      setCurrentQuestion((prev) => prev + 1)
    }
  }

  const handleBackQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleRewatchAnswers = () => {
    setCurrentQuestion(0)
    setIsSubmitted(false)
  }

  const handleResetQuiz = () => {
    setUserAnswers(Array.from({ length: quizData.length }, () => null))
    setIsSubmitted(false)
    setCurrentQuestion(0)
    setScore(0)
    setOptionSelected('')
  }

  if (isSubmitted) {
    return (
      <Results
        score={score}
        totalQuestions={quizData.length}
        handleResetQuiz={handleResetQuiz}
        handleRewatchAnswers={handleRewatchAnswers}
      />
    )
  }

  return (
    <>
      <h2>Câu {currentQuestion + 1}</h2>
      <p className="question">{quizData[currentQuestion].question}</p>

      {quizData[currentQuestion].options.map((option, index) => (
        <button
          key={option}
          className={`option ${optionSelected === option ? 'selected' : ''}`}
          disabled={!!optionSelected && optionSelected !== option}
          onClick={() => handleSelectedOption(option, index)}
        >
          {option}
        </button>
      ))}

      {optionSelected === quizData[currentQuestion].answer ? (
        <p className="correct-answer">Đáp án chính xác!</p>
      ) : optionSelected ? (
        <p className="incorrect-answer">
          Đáp án không chính xác. Đáp án đúng là:{' '}
          {quizData[currentQuestion].answer}
        </p>
      ) : (
        ''
      )}

      <div className="nav-buttons">
        <button onClick={handleBackQuestion} disabled={currentQuestion === 0}>
          Quay lại
        </button>
        <button onClick={handleNextQuestion} disabled={!optionSelected}>
          {currentQuestion === quizData.length - 1 ? 'Hoàn thành' : 'Tiếp theo'}
        </button>
      </div>
    </>
  )
}

export default Quiz
