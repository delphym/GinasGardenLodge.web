import { useEffect, useRef } from 'react'
import { Enquiry } from './Enquiry'
import { Icon } from './Icon'
import { PhotoControls } from './PhotoControls'
import { photos } from '../data/photos'
import { usePhotoNavigation } from '../hooks/usePhotoNavigation'

export type Modal = 'film' | 'enquiry' | number
export function MediaDialog({
  modal,
  onClose,
  onPhoto,
}: {
  modal: Modal
  onClose: () => void
  onPhoto: (index: number) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    const overflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = overflow
    }
  }, [])
  const move = (by: number) => {
    if (typeof modal === 'number')
      onPhoto((modal + by + photos.length) % photos.length)
  }
  const { onKeyDown, ...swipe } = usePhotoNavigation(move)
  return (
    <dialog
      ref={dialog}
      aria-label={
        modal === 'film'
          ? 'Aitutaki film'
          : modal === 'enquiry'
            ? 'Stay enquiry'
            : 'Gallery'
      }
      className={modal === 'enquiry' ? 'form' : 'media'}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose()
      }}
      onKeyDown={onKeyDown}
    >
      <button aria-label="Close" className="close" onClick={onClose}>
        <Icon name="close" />
      </button>
      {modal === 'enquiry' ? (
        <Enquiry />
      ) : modal === 'film' ? (
        <video
          src="./aitutaki.mp4"
          controls
          playsInline
          autoPlay
          aria-label="Silent aerial tour of Gina’s Garden Lodges and the Aitutaki coast"
        />
      ) : typeof modal === 'number' ? (
        <figure {...swipe}>
          <img src={'./' + photos[modal][0]} alt={photos[modal][1]} />
          <figcaption className="flex items-center justify-between gap-4 pt-4">
            {photos[modal][1]}
            <PhotoControls move={move} />
          </figcaption>
        </figure>
      ) : null}
    </dialog>
  )
}
