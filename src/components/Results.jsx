import React from 'react'

const Results = ({
  score,
  totalQuestions,
  handleResetQuiz,
  handleRewatchAnswers,
}) => {
  return (
    <div>
      <h2>Kết quả</h2>
      <p className="result">
        Bạn trả lời đúng {score}/{totalQuestions} câu
      </p>
      <div className="resultButtonsContainer">
        <button className="result-button" onClick={handleRewatchAnswers}>
          Xem lại
        </button>
        <button className="result-button" onClick={handleResetQuiz}>
          Làm lại
        </button>
      </div>
    </div>
  )
}

export default Results
