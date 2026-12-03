import type { Character, LoadStatus } from '../../types'
import CardGrid from '../card-grid'

interface GameProps {
  status: LoadStatus
  cards: Character[]
  isWon: boolean
  onCardClick: (character: Character) => void
  onPlayAgain: () => void
  onRetry: () => void
}

export default function Game({
  status,
  cards,
  isWon,
  onCardClick,
  onPlayAgain,
  onRetry,
}: GameProps) {
  if (status === 'loading') {
    return (
      <p className="panel" role="status">
        Loading characters…
      </p>
    )
  }

  if (status === 'error') {
    return (
      <div className="panel" role="alert">
        <p>The characters didn’t load. Check your connection and try again.</p>
        <button type="button" className="button" onClick={onRetry}>
          Retry
        </button>
      </div>
    )
  }

  if (isWon) {
    return (
      <div className="panel panel--win" role="alert">
        <h2>You won!</h2>
        <p>You picked all {cards.length} characters without a single repeat.</p>
        <button type="button" className="button" onClick={onPlayAgain} autoFocus>
          Play again
        </button>
      </div>
    )
  }

  return <CardGrid cards={cards} onCardClick={onCardClick} />
}
