interface ScoreboardProps {
  score: number
  bestScore: number
}

export default function Scoreboard({ score, bestScore }: ScoreboardProps) {
  return (
    <dl className="scoreboard">
      <div className="score">
        <dt>Score</dt>
        <dd>{score}</dd>
      </div>
      <div className="score score--best">
        <dt>Best score</dt>
        <dd>{bestScore}</dd>
      </div>
    </dl>
  )
}
