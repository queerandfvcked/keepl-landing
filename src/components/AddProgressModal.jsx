import React from 'react';

/**
 * AddProgressModal component
 * Non-interactive modal for landing page
 */
const AddProgressModal = () => {
  return (
    <div className="landing-architecture-modal">
      <div className="landing-architecture-modal-head">
        <div className="landing-architecture-modal-header">
          <h3 className="landing-architecture-modal-title">Add progress</h3>
          <div className="landing-architecture-modal-close"></div>
        </div>
        <p className="landing-architecture-modal-subtitle">Enter how much you've completed so far.</p>
      </div>
      
      <div className="landing-architecture-modal-input">
        <span className="landing-architecture-modal-input-text"></span>
      </div>
      
      <div className="landing-architecture-modal-button">
        <div className="landing-architecture-modal-button-content">
          <span className="landing-architecture-modal-button-label">Apply</span>
          <div className="landing-architecture-modal-button-icon"></div>
        </div>
      </div>
    </div>
  );
};

export default AddProgressModal;
