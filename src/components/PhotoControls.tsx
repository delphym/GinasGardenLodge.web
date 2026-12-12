import { Icon } from './Icon'
export function PhotoControls({
  move,
  children,
}: {
  move: (by: number) => void
  children?: React.ReactNode
}) {
  return (
    <div className="controls flex gap-3">
      {children}
      <button aria-label="Previous photo" onClick={() => move(-1)}>
        <Icon name="prev" />
      </button>
      <button aria-label="Next photo" onClick={() => move(1)}>
        <Icon name="next" />
      </button>
    </div>
  )
}
