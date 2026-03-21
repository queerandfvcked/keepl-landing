import PropTypes from 'prop-types'
import './Icon.css'

const ICON_SVGS = import.meta.glob('../../assets/icons/*/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const VARIANT_FALLBACKS = {
  linear: ['linear', 'linier'],
  bold: ['bold'],
}

const getIconSvg = (name, variant) => {
  if (!variant) return null

  const attempts = VARIANT_FALLBACKS[variant] ? [variant, ...VARIANT_FALLBACKS[variant]] : [variant]
  const uniqueAttempts = [...new Set(attempts)]

  for (const attempt of uniqueAttempts) {
    const svg = ICON_SVGS[`../../assets/icons/${name}/${attempt}.svg`]
    if (svg) return svg
  }

  return null
}

const normalizeSvg = (svg) =>
  svg
    ?.replace(/stroke="(?!none)([^"]*)"/g, 'stroke="currentColor"')
    .replace(/fill="(?!none)([^"]*)"/g, 'fill="currentColor"')

function Icon({
  name,
  label,
  size = 24,
  className = '',
  defaultVariant = 'linear',
  hoverVariant = 'bold',
  color = 'var(--icon-primary)',
  hoverColor,
}) {
  const baseSvg = normalizeSvg(getIconSvg(name, defaultVariant))
  const hoverSvg = hoverVariant ? normalizeSvg(getIconSvg(name, hoverVariant)) : null
  const classNames = ['icon', 'mobile-icon']
  if (className) classNames.push(className)
  classNames.push(hoverSvg ? 'icon--with-hover' : 'icon--static')
  const composedClassName = classNames.join(' ')
  const style = {
    '--icon-size': `${size}px`,
    '--icon-color': color,
    '--icon-hover-color': hoverColor ?? color,
  }

  return (
    <span
      className={composedClassName}
      role={label ? 'img' : 'presentation'}
      aria-label={label || undefined}
      style={style}
    >
      {baseSvg && (
        <span
          className="icon__layer icon__layer--base"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: baseSvg }}
        />
      )}
      {hoverSvg && (
        <span
          className="icon__layer icon__layer--hover"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: hoverSvg }}
        />
      )}
    </span>
  )
}

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  size: PropTypes.number,
  className: PropTypes.string,
  defaultVariant: PropTypes.oneOf(['linear', 'bold']),
  hoverVariant: PropTypes.oneOfType([
    PropTypes.oneOf(['bold', 'linear']),
    PropTypes.bool,
  ]),
  color: PropTypes.string,
  hoverColor: PropTypes.string,
}

export default Icon
