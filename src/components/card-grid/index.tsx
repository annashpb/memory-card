import { useEffect, useRef } from 'react'
import type { Character } from '../../types'
import Card from '../card'

interface CardGridProps {
  cards: Character[]
  onCardClick: (character: Character) => void
}

export default function CardGrid({ cards, onCardClick }: CardGridProps) {
  const gridRef = useRef<HTMLUListElement>(null)

  // Replay a short "deal" animation on every new order. Done here rather than by
  // remounting the cards, so images and keyboard focus are kept.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    for (const item of gridRef.current?.children ?? []) {
      item.animate(
        [
          { opacity: 0.2, transform: 'scale(0.94)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: 220, easing: 'ease-out' },
      )
    }
  }, [cards])

  return (
    <ul className="card-grid" ref={gridRef}>
      {cards.map((character) => (
        <li key={character.id}>
          <Card character={character} onClick={onCardClick} />
        </li>
      ))}
    </ul>
  )
}
