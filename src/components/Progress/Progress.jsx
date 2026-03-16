import PropTypes from 'prop-types'
import './Progress.css'

const clamp = (value, min, max) => {
  if (typeof value !== 'number' || Number.isNaN(value)) return min
  return Math.min(Math.max(value, min), max)
}

function Progress({ value, color = 'green', size = 'md', className = '' }) {
  const percent = clamp(value, 0, 100)
  const classes = ['app-progress', `app-progress--${color}`, className].filter(Boolean).join(' ')
  const trackClasses = ['app-progress__track', `app-progress__track--${size}`].join(' ')
  const barClasses = ['app-progress__bar', `app-progress__bar--${color}`].join(' ')

  return (
    <div className={classes} role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <div className={trackClasses}>
        <div className={barClasses} style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

Progress.propTypes = {
  value: PropTypes.number.isRequired,
  color: PropTypes.oneOf(['primary', 'grey', 'green', 'red', 'yellow']),
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  className: PropTypes.string,
}

export default Progress
