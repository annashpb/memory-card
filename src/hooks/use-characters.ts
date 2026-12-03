import { useEffect, useState } from 'react'
import type { Character, LoadStatus } from '../types'
import { preloadImage } from '../utils/preload-image'
import { shuffle } from '../utils/shuffle'

// The API rejects ?limit=, so fetch the full list and slice it here.
const API_URL = 'https://finalspaceapi.com/api/v0/character/'
const CARD_COUNT = 20

interface ApiCharacter {
  id: number
  name: string
  img_url: string
}

export function useCharacters() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal })
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)

        const data: unknown = await response.json()
        if (!Array.isArray(data)) throw new Error('Unexpected response shape')

        const firstCharacters = (data as ApiCharacter[])
          .slice(0, CARD_COUNT)
          .map(({ id, name, img_url }) => ({ id, name: name.trim(), image: img_url }))

        // Stay in the loading state until every picture is ready to show.
        await Promise.all(firstCharacters.map(({ image }) => preloadImage(image)))
        if (controller.signal.aborted) return

        setCharacters(shuffle(firstCharacters))
        setStatus('ready')
      } catch (error) {
        if (controller.signal.aborted) return
        console.error(error)
        setStatus('error')
      }
    }

    load()
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setStatus('loading')
    setAttempt((current) => current + 1)
  }

  return { characters, status, retry }
}
