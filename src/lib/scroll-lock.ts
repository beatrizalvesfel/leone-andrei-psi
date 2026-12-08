/** Trava o scroll sem esconder a scrollbar (evita flicker de layout). */

const preventWheel = (event: Event) => {
  event.preventDefault()
}

const preventKeys = (event: KeyboardEvent) => {
  const keys = [
    'ArrowDown',
    'ArrowUp',
    'PageDown',
    'PageUp',
    'Home',
    'End',
    ' ',
  ]
  if (keys.includes(event.key)) {
    event.preventDefault()
  }
}

export function lockScroll() {
  window.addEventListener('wheel', preventWheel, { passive: false })
  window.addEventListener('touchmove', preventWheel, { passive: false })
  window.addEventListener('keydown', preventKeys)
}

export function unlockScroll() {
  window.removeEventListener('wheel', preventWheel)
  window.removeEventListener('touchmove', preventWheel)
  window.removeEventListener('keydown', preventKeys)
}
