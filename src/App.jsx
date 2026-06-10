import { useState } from 'react'
import Home from './components/Home'
import Quiz from './components/Quiz'
import Results from './components/Results'

export default function App() {
  const [screen, setScreen] = useState('home') // home | loading | quiz | results
  const [questions, setQuestions] = useState([])
  const [score, setScore] = useState(0)
  const [config, setConfig] = useState(null)

  const startQuiz = async (selectedConfig) => {
    setConfig(selectedConfig)
    setScreen('loading')
    try {
      const res = await fetch(
        `https://opentdb.com/api.php?amount=10&category=${selectedConfig.categoryId}&difficulty=${selectedConfig.difficulty}&type=multiple`
      )
      const data = await res.json()
      if (data.response_code === 0) {
        setQuestions(data.results)
        setScreen('quiz')
      } else {
        alert('Not enough questions for this selection. Try another category or difficulty.')
        setScreen('home')
      }
    } catch {
      alert('Failed to fetch questions. Check your internet connection.')
      setScreen('home')
    }
  }

  const finishQuiz = (finalScore) => {
    setScore(finalScore)
    setScreen('results')
  }

  const restart = () => {
    setScreen('home')
    setQuestions([])
    setScore(0)
    setConfig(null)
  }

  const playAgain = () => {
    startQuiz(config)
  }

  return (
    <div className="app">
      {screen === 'home' && <Home onStart={startQuiz} />}
      {screen === 'loading' && (
        <div className="loading">
          <div className="spinner" />
          <p>Loading questions...</p>
        </div>
      )}
      {screen === 'quiz' && (
        <Quiz questions={questions} onFinish={finishQuiz} />
      )}
      {screen === 'results' && (
        <Results
          score={score}
          total={questions.length}
          onRestart={restart}
          onPlayAgain={playAgain}
        />
      )}
    </div>
  )
}
