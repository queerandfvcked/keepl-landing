import PropTypes from 'prop-types'
import Button from '../Button/Button'
import './Modal.css'

/**
 * Modal Footer component
 * Contains buttons or custom footer content
 */
function ModalFooter({ buttons = [], footer, className = '' }) {
  if (footer) {
    return (
      <footer className={`modal__footer ${className}`.trim()}>
        <div className="modal__footer-extra">{footer}</div>
      </footer>
    )
  }

  if (buttons.length === 0) {
    return null
  }

  return (
    <footer className={`modal__footer ${className}`.trim()}>
      <div className="modal__footer-buttons">
        {buttons.map((button, index) => {
          const { label, key: buttonKey, className: buttonClassName, ...buttonProps } = button
          const buttonClasses = ['modal__footer-button', buttonClassName].filter(Boolean).join(' ')

          return (
            <Button
              key={buttonKey ?? index}
              label={label}
              className={buttonClasses}
              color={buttonProps.color ?? 'primary'}
              variant={buttonProps.variant ?? 'default'}
              size={buttonProps.size ?? 'default'}
              {...buttonProps}
            />
          )
        })}
      </div>
    </footer>
  )
}

ModalFooter.propTypes = {
  buttons: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func,
    color: PropTypes.oneOf(['green', 'primary', 'danger']),
    variant: PropTypes.oneOf(['default', 'round', 'text']),
    size: PropTypes.oneOf(['default', 'sm']),
    className: PropTypes.string,
  })),
  footer: PropTypes.node,
  className: PropTypes.string
}

export default ModalFooter
