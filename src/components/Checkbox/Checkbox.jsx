import { useId } from 'react'
import PropTypes from 'prop-types'
import './Checkbox.css'

function Checkbox({
  id,
  name,
  size = 'lg',
  checked,
  defaultChecked,
  disabled = false,
  label = '',
  ariaLabel,
  className = '',
  onChange,
}) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  const classes = ['checkbox', 'mobile-checkbox', `checkbox--size-${size}`, disabled && 'checkbox--disabled', className]
    .filter(Boolean)
    .join(' ')

  return (
    <label htmlFor={inputId} className={classes}>
      <input
        id={inputId}
        name={name}
        type="checkbox"
        className="checkbox__input"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        aria-label={ariaLabel || (!label ? 'checkbox' : undefined)}
        aria-checked={checked}
        onChange={onChange}
      />
      <span className="checkbox__box" aria-hidden="true" />
      {label && <span className="checkbox__label">{label}</span>}
    </label>
  )
}

Checkbox.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  size: PropTypes.oneOf(['lg', 'md', 'sm']),
  checked: PropTypes.bool,
  defaultChecked: PropTypes.bool,
  disabled: PropTypes.bool,
  label: PropTypes.string,
  ariaLabel: PropTypes.string,
  className: PropTypes.string,
  onChange: PropTypes.func,
}

export default Checkbox
