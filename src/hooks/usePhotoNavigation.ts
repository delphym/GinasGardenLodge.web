import { useRef } from 'react'
export function usePhotoNavigation(move: (by: number) => void) {
  const touch = useRef(0)
  return {
    onTouchStart: (e: React.TouchEvent) =>
      (touch.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      let dx = e.changedTouches[0].clientX - touch.current
      if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1)
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    },
  }
}
