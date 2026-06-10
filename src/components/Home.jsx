import { useState } from 'react'

const CATEGORIES = [
  { id: 9,  name: 'General Knowledge', icon: '🧠' },
  { id: 17, name: 'Science & Nature',  icon: '🔬' },
  { id: 21, name: 'Sports',            icon: '⚽' },
  { id: 23, name: 'History',           icon: '📜' },
  { id: 11, name: 'Movies',            icon: '🎬' },
  { id: 12, name: 'Music',             icon: '🎵' },
  { id: 15, name: 'Video Games',       icon: '🎮' },
  { id: 27, name: 'Animals',           icon: '🐾' },
]

const DIFFICULTIES = ['easy', 'medium', 'hard']

export default function Home({ onStart }) {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [difficulty, setDifficulty] = useState('medium')

  const handleStart = () => {
    if (!selectedCategory) return
    onStart({ categoryId: selectedCategory.id, difficulty, categoryName: selectedCategory.name })
  }

  return (
    <div className="home">
      <h1>⚡ Quiz App</h1>
      <p>Test your knowledge — 10 questions, multiple categories</p>

      <div className="category-grid">
        {CATEGORIES.map(cat => (
          <div
            key={cat.id}
            className={`category-card ${selectedCategory?.id === cat.id ? 'selected' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            <div className="icon">{cat.icon}</div>
            <span>{cat.name}</span>
          </div>
        ))}
      </div>

      <div className="difficulty-row">
        {DIFFICULTIES.map(d => (
          <button
            key={d}
            className={`diff-btn ${difficulty === d ? 'selected' : ''}`}
            onClick={() => setDifficulty(d)}
          >
            {d.charAt(0).toUpperCase() + d.slice(1)}
          </button>
        ))}
      </div>

      <button className="start-btn" onClick={handleStart} disabled={!selectedCategory}>
        {selectedCategory ? `Start ${selectedCategory.name}` : 'Select a Category'}
      </button>
    </div>
  )
}
