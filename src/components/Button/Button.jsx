import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import './Button.css'

function Button({
  label = '',
  ariaLabel,
  type = 'button',
  color = 'green',
  size = 'default',
  variant = 'default',
  iconName,
  iconLeftName,
  iconRightName,
  iconPosition = 'right',
  iconColor,
  className = '',
  disabled = false,
  onClick,
  ...rest
}) {
  const isRound = variant === 'round'
  const showLabel = !isRound && Boolean(label)

  const computedLeftIconName = iconLeftName ?? (!isRound && iconPosition === 'left' ? iconName : null)
  const computedRightIconName = iconRightName ?? (!isRound && iconPosition === 'right' ? iconName : null)
  const roundIconName = isRound
    ? iconName ?? iconLeftName ?? iconRightName ?? computedLeftIconName ?? computedRightIconName
    : null

  const iconClasses = []
  if (!isRound) {
    if (computedLeftIconName || computedRightIconName) {
      iconClasses.push('button--with-icon')
    }
    if (computedLeftIconName) iconClasses.push('button--icon-left')
    if (computedRightIconName) iconClasses.push('button--icon-right')
  }

  const colorClass = color ? `button--color-${color}` : ''
  const variantClass = variant ? `button--variant-${variant}` : ''
  const sizeClass = size ? `button--size-${size}` : ''

  const classes = [
    'button',
    'mobile-button', // Добавляем мобильный класс
    variantClass,
    colorClass,
    sizeClass,
    ...iconClasses,
    disabled && 'button--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const iconPixelSize = size === 'sm' ? 20 : 24

  const renderIcon = (name) => (
    <Icon
      key={name}
      name={name}
      size={isRound ? iconPixelSize : iconPixelSize}
      hoverVariant={false}
      color={iconColor || "currentColor"}
      className="button__icon"
    />
  )

  const accessibleLabel = ariaLabel || label
  const buttonAriaLabel = !showLabel && accessibleLabel ? { 'aria-label': accessibleLabel } : undefined

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...buttonAriaLabel}
      {...rest}
    >
      {variant === 'round' ? (
        roundIconName && renderIcon(roundIconName)
      ) : (
        <>
          {computedLeftIconName && renderIcon(computedLeftIconName)}
          {showLabel && <span className="button__label">{label}</span>}
          {computedRightIconName && renderIcon(computedRightIconName)}
        </>
      )}
    </button>
  )
}

Button.propTypes = {
  label: PropTypes.string,
  ariaLabel: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  color: PropTypes.oneOf(['green', 'primary', 'danger', 'neutral-dark']),
  size: PropTypes.oneOf(['default', 'sm']),
  variant: PropTypes.oneOf(['default', 'round', 'text']),
  iconName: PropTypes.string,
  iconLeftName: PropTypes.string,
  iconRightName: PropTypes.string,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  iconColor: PropTypes.string,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
}

export default Button
