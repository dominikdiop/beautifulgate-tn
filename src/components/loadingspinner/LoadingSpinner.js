// components/LoadingSpinner.jsx
import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="spinner-container">
      <div className="coffee-spinner">
        {/* Option 1: Coffee Bean Spinner */}
        <div className="coffee-bean-spinner">
          <div className="bean bean1"></div>
          <div className="bean bean2"></div>
          <div className="bean bean3"></div>
          <div className="steam steam1"></div>
          <div className="steam steam2"></div>
          <div className="steam steam3"></div>
        </div>
        
        {/* Option 2: Coffee Cup Spinner (uncomment to use) */}
        {/* <div className="coffee-cup-spinner">
          <div className="cup">
            <div className="cup-top"></div>
            <div className="cup-handle"></div>
            <div className="coffee-liquid"></div>
          </div>
          <div className="steam-ring"></div>
        </div> */}
        
        <p className="loading-text">Brewing your coffee...</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;