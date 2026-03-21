import PropTypes from 'prop-types'
import './StatusEmoji.css'

const EMOJI_ASSETS = import.meta.glob('../../assets/status-emojis/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
})

const TYPE_SLUGS = {
  disappointed: 'disappointed-face',
  'disappointed-face': 'disappointed-face',
  grinning: 'grinning-face',
  'grinning-face': 'grinning-face',
  neutral: 'neutral-face',
  'neutral-face': 'neutral-face',
  relieved: 'relieved-face',
  'relieved-face': 'relieved-face',
  sleeping: 'sleeping-face',
  'sleeping-face': 'sleeping-face',
  sunglasses: 'smiling-face-with-sunglasses',
  'smiling-face-with-sunglasses': 'smiling-face-with-sunglasses',
  tired: 'tired-face',
  'tired-face': 'tired-face',
}

const SIZE_VALUES = ['default', 'sm', 'xs']
const STATE_VALUES = ['default', 'placeholder']

function resolveAssetPath(type, size, state) {
  const typeSlug = TYPE_SLUGS[type] ?? type
  const sizeSegment = size === 'default' ? 'Default' : size === 'xs' ? 'sm' : size
  const stateSegment = state === 'default' ? 'Default' : state
  return `../../assets/status-emojis/type=${typeSlug}, size=${sizeSegment}, state=${stateSegment}.svg`
}

function StatusEmoji({
  type = 'neutral-face',
  size = 'default',
  state = 'default',
  selected = false,
  className = '',
  label,
  ...props
}) {
  const assetPath = resolveAssetPath(type, size, state)
  const assetUrl = EMOJI_ASSETS[assetPath]

  const classes = [
    'status-emoji',
    selected && 'status-emoji--selected',
    state === 'placeholder' && 'status-emoji--placeholder',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const pixelSize = size === 'sm' ? 48 : size === 'xs' ? 24 : 63
  const ariaLabel = label || type.replace(/-/g, ' ')

  if (!assetUrl) {
    console.warn(`StatusEmoji: asset not found for type="${type}" size="${size}" state="${state}"`)
  }

  return (
    <span className={classes} style={{ '--status-emoji-size': `${pixelSize}px` }} role="img" aria-label={ariaLabel} {...props}>
      {assetUrl && <img src={assetUrl} alt="" draggable={false} />}
    </span>
  )
}

StatusEmoji.propTypes = {
  type: PropTypes.string,
  size: PropTypes.oneOf(SIZE_VALUES),
  state: PropTypes.oneOf(STATE_VALUES),
  selected: PropTypes.bool,
  className: PropTypes.string,
  label: PropTypes.string,
}

export default StatusEmoji
