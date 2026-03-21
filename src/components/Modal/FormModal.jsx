import { useId } from 'react'
import PropTypes from 'prop-types'
import ModalBase from './ModalBase'
import ModalHeader from './ModalHeader'
import ModalBody from './ModalBody'
import ModalFooter from './ModalFooter'
import Input from '../Input/Input'
import './Modal.css'

/**
 * Form Modal component
 * Used for forms with inputs (password change, feedback, etc.)
 */
const FormModal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  inputs = [],
  submitLabel = 'Submit',
  submitColor = 'primary',
  onCancel,
  onSubmit,
  showCancel = true,
  submitDisabled = false,
  width = 548,
  className = '',
  overlayClassName = '',
  showSuccessAnimation
}) => {
  const baseId = useId()
  const titleId = title ? `${baseId}-title` : undefined
  const subtitleId = subtitle ? `${baseId}-subtitle` : undefined

  const handleSubmit = () => {
    onSubmit?.()
    // Only close modal if onCancel is provided (for success state)
    if (onCancel) {
      onClose?.()
    }
  }

  const handleCancel = () => {
    onCancel?.()
    onClose?.()
  }

  const buttons = []
  
  if (showCancel) {
    buttons.push({
      key: 'cancel',
      label: cancelLabel,
      onClick: handleCancel,
      color: 'neutral-dark'
    })
  }
  
  buttons.push({
    key: 'submit',
    label: submitLabel,
    onClick: handleSubmit,
    color: submitColor,
    disabled: submitDisabled
  })

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={onClose}
      width={width}
      className={`form-modal ${className}`.trim()}
      overlayClassName={overlayClassName}
    >
      <ModalHeader
        title={title}
        subtitle={subtitle}
        titleId={titleId}
        subtitleId={subtitleId}
        onClose={onClose}
      />

      <ModalBody>
        {showSuccessAnimation ? (
          <div className="modal__success-checkbox">
            <div className="modal__checkbox-container">
              <div className="modal__checkbox-checkmark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L9 17l-5-5" stroke="#2FAF7A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div className="modal__checkbox-pulse"></div>
            </div>
            <div className="modal__success-text">Email successfully added!</div>
          </div>
        ) : (
          inputs.map((inputProps, index) => {
            if (inputProps?.as === 'textarea') {
              const {
                id,
                label,
                hint,
                placeholder,
                rows = 4,
                value,
                defaultValue,
                onChange,
                onBlur,
                onFocus,
                maxLength,
                minLength,
                required,
                disabled,
                className,
                name,
              } = inputProps
              return (
                <label key={id ?? index} className={["modal__textarea", className].filter(Boolean).join(' ')}>
                  {label && <span className="modal__textarea-label">{label}</span>}
                  <textarea
                    id={id}
                    name={name}
                    placeholder={placeholder}
                    rows={rows}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    onBlur={onBlur}
                    onFocus={onFocus}
                    maxLength={maxLength}
                    minLength={minLength}
                    required={required}
                    disabled={disabled}
                  />
                  {hint && <span className="modal__textarea-hint">{hint}</span>}
                </label>
              )
            }

            return <Input key={inputProps.id ?? index} {...inputProps} />
          })
        )}
      </ModalBody>

      <ModalFooter buttons={buttons} />
    </ModalBase>
  )
}

FormModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  inputs: PropTypes.arrayOf(PropTypes.object),
  submitLabel: PropTypes.string,
  submitColor: PropTypes.oneOf(['primary', 'danger', 'green', 'neutral-dark']),
  cancelLabel: PropTypes.string,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func,
  submitDisabled: PropTypes.bool,
  showCancel: PropTypes.bool,
  width: PropTypes.number,
  className: PropTypes.string,
  overlayClassName: PropTypes.string,
  showSuccessAnimation: PropTypes.bool
}

export default FormModal
