import { useEffect, useId } from 'react'
import { createPortal } from 'react-dom'
import PropTypes from 'prop-types'
import './Modal.css'

/**
 * Base Modal container component
 * Provides overlay, scroll management, and basic modal structure
 */
function ModalBase({
  isOpen,
  onClose,
  children,
  className = '',
  overlayClassName = '',
  width = 548,
  role = 'dialog'
}) {
  const baseId = useId()

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
      }
    }

    const { body, documentElement } = document
    const originalOverflow = body.style.overflow
    const originalPaddingRight = body.style.paddingRight

    const scrollBarWidth = window.innerWidth - documentElement.clientWidth
    if (scrollBarWidth > 0) {
      const computedPaddingRight = parseFloat(getComputedStyle(body).paddingRight || '0')
      body.style.paddingRight = `${computedPaddingRight + scrollBarWidth}px`
    }

    body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      body.style.overflow = originalOverflow
      body.style.paddingRight = originalPaddingRight
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose?.()
    }
  }

  const overlayClasses = ['modal-overlay', overlayClassName].filter(Boolean).join(' ')
  const modalClasses = ['modal', className].filter(Boolean).join(' ')
  const style = { '--modal-width': `${width}px` }

  return createPortal(
    <div className={overlayClasses} onMouseDown={handleOverlayClick}>
      <div
        className={modalClasses}
        role={role}
        aria-modal="true"
        style={style}
        onMouseDown={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}

ModalBase.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  overlayClassName: PropTypes.string,
  width: PropTypes.number,
  role: PropTypes.string
}

export default ModalBase
