import { useState } from 'react'
import Game from '../components/game'
import Header from '../components/header'
import Scoreboard from '../components/scoreboard'
import { useCharacters } from '../hooks/use-characters'
import type { Character } from '../types'
import { shuffle } from '../utils/shuffle'

export default function App() {
  const { characters, status, retry } = useCharacters()
  const [reshuffled, setReshuffled] = useState<Character[] | null>(null)
  const [clickedIds, setClickedIds] = useState<ReadonlySet<number>>(new Set())
  const [bestScore, setBestScore] = useState(0)
  const [repeatedName, setRepeatedName] = useState<string | null>(null)

  const cards = reshuffled ?? characters
  const score = clickedIds.size
  const isWon = cards.length > 0 && score === cards.length

  function handleCardClick({ id, name }: Character) {
    if (clickedIds.has(id)) {
      setClickedIds(new Set())
      setRepeatedName(name)
    } else {
      const nextIds = new Set(clickedIds).add(id)
      setClickedIds(nextIds)
      setBestScore((best) => Math.max(best, nextIds.size))
      setRepeatedName(null)
    }
    setReshuffled(shuffle(cards))
  }

  function handlePlayAgain() {
    setClickedIds(new Set())
    setReshuffled(shuffle(cards))
  }

  return (
    <main className="app">
      <div className="top">
        <Header />
        <Scoreboard score={score} bestScore={bestScore} />
      </div>

      <p className="notice" role="status">
        {repeatedName && `You already picked ${repeatedName}. Your score is back to 0.`}
      </p>

      <Game
        status={status}
        cards={cards}
        isWon={isWon}
        onCardClick={handleCardClick}
        onPlayAgain={handlePlayAgain}
        onRetry={retry}
      />
    </main>
  )
}
