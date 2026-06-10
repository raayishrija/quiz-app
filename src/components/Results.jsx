export default function Results({ score, total, onRestart, onPlayAgain }) {
  const percentage = Math.round((score / total) * 100)
  const wrong = total - score

  const getMessage = () => {
    if (percentage === 100) return { text: '🏆 Perfect Score!', sub: 'Absolutely flawless!' }
    if (percentage >= 80) return { text: '🎉 Excellent!', sub: 'You really know your stuff!' }
    if (percentage >= 60) return { text: '👍 Good Job!', sub: 'Solid performance!' }
    if (percentage >= 40) return { text: '😅 Not Bad!', sub: 'Room to improve!' }
    return { text: '💪 Keep Practicing!', sub: 'Try again and beat your score!' }
  }

  const { text, sub } = getMessage()
  const degrees = (percentage / 100) * 360

  return (
    <div className="results">
      <div
        className="score-circle"
        style={{
          background: `conic-gradient(#e94560 ${degrees}deg, rgba(255,255,255,0.08) ${degrees}deg)`
        }}
      >
        <div className="score-number">{percentage}%</div>
      </div>

      <h2>{text}</h2>
      <p className="subtitle">{sub}</p>

      <div className="stats-row">
        <div className="stat">
          <div className="val green">{score}</div>
          <div className="lbl">Correct</div>
        </div>
        <div className="stat">
          <div className="val red">{wrong}</div>
          <div className="lbl">Wrong</div>
        </div>
        <div className="stat">
          <div className="val blue">{total}</div>
          <div className="lbl">Total</div>
        </div>
      </div>

      <div className="results-btns">
        <button className="btn-primary" onClick={onPlayAgain}>
          🔄 Play Again
        </button>
        <button className="btn-secondary" onClick={onRestart}>
          🏠 Change Category
        </button>
      </div>
    </div>
  )
}
