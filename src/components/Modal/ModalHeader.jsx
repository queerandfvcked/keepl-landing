import { useId } from 'react'
import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import './Modal.css'

/**
 * Modal Header component
 * Contains title, subtitle, and close button/actions
 */
function ModalHeader({
  title,
  subtitle,
  titleId,
  subtitleId,
  headerActions = [],
  onClose,
  className = ''
}) {
  return (
    <header className={`modal__header ${className}`.trim()}>
      <div className="modal__heading">
        {title && (
          <h2 className="modal__title" id={titleId}>
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="modal__subtitle" id={subtitleId}>
            {subtitle}
          </p>
        )}
      </div>

      {(headerActions?.length || onClose) && (
        <div className="modal__header-actions">
          {headerActions?.map((action, index) => (
            <span className="modal__header-action" key={action?.key ?? index}>
              {action}
            </span>
          ))}
          {onClose && (
            <button 
              type="button" 
              className="modal__close" 
              onClick={onClose} 
              aria-label="Close dialog"
            >
              <Icon name="close" size={24} hoverVariant={false} />
            </button>
          )}
        </div>
      )}
    </header>
  )
}

ModalHeader.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  titleId: PropTypes.string,
  subtitleId: PropTypes.string,
  headerActions: PropTypes.array,
  onClose: PropTypes.func,
  className: PropTypes.string
}

export default ModalHeader
