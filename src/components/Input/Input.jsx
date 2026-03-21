import { forwardRef, useId } from 'react'
import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import './Input.css'

const SUPPORTED_STATUSES = [
  'default',
  'placeholder',
  'hover',
  'clicked',
  'focused',
  'typing',
  'filled',
  'success',
  'error',
  'opened',
  'disabled',
]

const Input = forwardRef(function Input(
  {
    id,
    name,
    type = 'text',
    inputMode,
    pattern,
    label,
    hint,
    hintIcon,
    hintIconColor = 'var(--icon-secondary',
    startIcon,
    endIcon,
    startIconColor = 'var(--color-green-500)',
    endIconColor = 'var(--icon-primary)',
    variant = 'default',
    size = 'lg',
    status = 'default',
    value,
    defaultValue,
    placeholder,
    disabled = false,
    required = false,
    maxLength,
    className = '',
    onChange,
    onFocus,
    onBlur,
    onSuffixClick,
    onSuffixMouseDown,
    suffixAriaLabel,
    onKeyDown,
    autoFocus = false,
  },
  ref,
) {
  const internalId = useId()
  const inputId = id ?? internalId
  const labelId = label ? `${inputId}-label` : undefined
  const hintId = hint && variant !== 'dropdown' ? `${inputId}-hint` : undefined

  const normalizedStatus = SUPPORTED_STATUSES.includes(status) ? status : 'default'
  const isDisabled = disabled || normalizedStatus === 'disabled'
  const isDropdown = variant === 'dropdown'

  const resolvedEndIcon = endIcon ?? (isDropdown ? 'arrow-up-down' : undefined)
  const resolvedEndIconColor = isDropdown ? 'var(--icon-secondary)' : endIconColor
  const suffixA11yLabel = suffixAriaLabel || (isDropdown ? 'Toggle dropdown' : undefined)

  const classes = [
    'input',
    `input--size-${size}`,
    `input--status-${normalizedStatus}`,
    `input--variant-${variant}`,
    isDisabled && 'input--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const handleSuffixMouseDown = (event) => {
    if (onSuffixMouseDown) {
      onSuffixMouseDown(event)
    }
    // Prevent focus loss when clicking suffix
    if (onSuffixClick) {
      event.preventDefault()
    }
  }

  const handleSuffixClick = (event) => {
    if (onSuffixClick) {
      onSuffixClick(event)
    }
  }

  const inputProps = {
    ref,
    id: inputId,
    name,
    type,
    inputMode,
    pattern,
    value,
    defaultValue,
    placeholder,
    disabled: isDisabled,
    required,
    maxLength,
    onChange,
    onFocus,
    onBlur,
    onKeyDown,
    autoFocus,
    className: 'input__field',
    'aria-labelledby': labelId,
    'aria-describedby': hintId,
    'aria-invalid': normalizedStatus === 'error',
  }

  return (
    <label className={classes}>
      {label && <span className="input__label">{label}</span>}
      <div className="input__wrapper">
        {startIcon && (
          <Icon
            name={startIcon}
            size={size === 'lg' ? 20 : 16}
            color={startIconColor}
            className="input__start-icon"
          />
        )}
        <input {...inputProps} />
        {resolvedEndIcon && (
          <button
            type="button"
            className="input__end-icon"
            onClick={handleSuffixClick}
            onMouseDown={handleSuffixMouseDown}
            aria-label={suffixA11yLabel}
            disabled={isDisabled}
          >
            <Icon
              name={resolvedEndIcon}
              size={size === 'lg' ? 20 : 16}
              color={resolvedEndIconColor}
            />
          </button>
        )}
      </div>
      {(hint || hintIcon) && (
        <div className="input__hint">
          {hintIcon && (
            <Icon
              name={hintIcon}
              size={14}
              color={hintIconColor}
              className="input__hint-icon"
            />
          )}
          {hint && <span className="input__hint-text">{hint}</span>}
        </div>
      )}
    </label>
  )
})

Input.displayName = 'Input'

Input.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  type: PropTypes.oneOf(['text', 'email', 'password', 'tel', 'url', 'search']),
  inputMode: PropTypes.string,
  pattern: PropTypes.string,
  label: PropTypes.string,
  hint: PropTypes.string,
  hintIcon: PropTypes.string,
  hintIconColor: PropTypes.string,
  startIcon: PropTypes.string,
  endIcon: PropTypes.string,
  startIconColor: PropTypes.string,
  endIconColor: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'dropdown']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  status: PropTypes.oneOf(SUPPORTED_STATUSES),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  maxLength: PropTypes.number,
  className: PropTypes.string,
  onChange: PropTypes.func,
  onFocus: PropTypes.func,
  onBlur: PropTypes.func,
  onSuffixClick: PropTypes.func,
  onSuffixMouseDown: PropTypes.func,
  suffixAriaLabel: PropTypes.string,
  onKeyDown: PropTypes.func,
  autoFocus: PropTypes.bool,
}

export default Input
