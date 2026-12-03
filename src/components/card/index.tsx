import type { Character } from '../../types'

interface CardProps {
  character: Character
  onClick: (character: Character) => void
}

export default function Card({ character, onClick }: CardProps) {
  return (
    <button type="button" className="card" onClick={() => onClick(character)}>
      {/* The visible name already labels the button, so the image is decorative. */}
      <img src={character.image} alt="" draggable={false} />
      <span className="card__name">{character.name}</span>
    </button>
  )
}
