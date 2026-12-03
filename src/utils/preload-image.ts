/**
 * Downloads an image into the browser cache. Resolves on failure too, so that
 * one broken picture doesn't block the whole game.
 */
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = () => resolve()
    image.onerror = () => resolve()
    image.src = src
  })
}
