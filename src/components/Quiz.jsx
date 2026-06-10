import { useState, useEffect, useCallback } from 'react'

function decodeHTML(html) {
  const txt = document.createElement('textarea')
  txt.innerHTML = html
  return txt.value
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

export default function Quiz({ questions, onFinish }) {
  const [current, setCurrent] = useState(0)
  const [options, setOptions] = useState([])
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(15)
  const [answered, setAnswered] = useState(false)

  const question = questions[current]
  const correctAnswer = decodeHTML(question.correct_answer)

  const buildOptions = useCallback(() => {
    const all = [...question.incorrect_answers, question.correct_answer].map(decodeHTML)
    setOptions(shuffle(all))
    setSelected(null)
    setAnswered(false)
    setTimeLeft(15)
  }, [current]) // eslint-disable-line

  useEffect(() => { buildOptions() }, [buildOptions])

  // Timer
  useEffect(() => {
    if (answered) return
    if (timeLeft === 0) {
      setAnswered(true)
      return
    }
    const t = setTimeout(() => setTimeLeft(t => t - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft, answered])

  const handleSelect = (opt) => {
    if (answered) return
    setSelected(opt)
    setAnswered(true)
    if (opt === correctAnswer) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent(c => c + 1)
    } else {
      onFinish(selected === correctAnswer ? score + 1 : score)
    }
  }

  const getOptionClass = (opt) => {
    if (!answered) return ''
    if (opt === correctAnswer) return 'correct'
    if (opt === selected && opt !== correctAnswer) return 'wrong'
    return ''
  }

  const progress = ((current) / questions.length) * 100

  return (
    <div className="quiz">
      <div className="quiz-header">
        <div className="progress-info">
          Question <span>{current + 1}</span> of <span>{questions.length}</span>
        </div>
        <div className={`timer ${timeLeft <= 5 ? 'urgent' : ''}`}>
          ⏱ {timeLeft}s
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="question-card">
        <h2>{decodeHTML(question.question)}</h2>
      </div>

      <div className="options">
        {options.map((opt, i) => (
          <button
            key={i}
            className={`option-btn ${getOptionClass(opt)}`}
            onClick={() => handleSelect(opt)}
            disabled={answered}
          >
            {opt}
          </button>
        ))}
      </div>

      {answered && (
        <div style={{ textAlign: 'right', marginTop: '20px' }}>
          <button className="btn-primary" onClick={handleNext}>
            {current + 1 < questions.length ? 'Next Question →' : 'See Results'}
          </button>
        </div>
      )}
    </div>
  )
}
