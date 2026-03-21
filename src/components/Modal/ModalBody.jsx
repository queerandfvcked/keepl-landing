import PropTypes from 'prop-types'
import './Modal.css'

/**
 * Modal Body component
 * Contains main content area
 */
function ModalBody({ children, className = '' }) {
  return (
    <div className={`modal__body ${className}`.trim()}>
      {children}
    </div>
  )
}

ModalBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string
}

export default ModalBody
