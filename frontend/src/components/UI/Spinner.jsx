import React from 'react';

const Spinner = ({ size = 'medium', color = 'indigo' }) => {
  const sizeMap = {
    small: '20px',
    medium: '36px',
    large: '54px'
  };

  const selectedSize = sizeMap[size] || sizeMap.medium;
  const borderSize = size === 'small' ? '2.5px' : size === 'large' ? '4.5px' : '3.5px';
  
  const colorMap = {
    indigo: '#6366f1',
    pink: '#db2777',
    teal: '#14b8a6',
    white: '#ffffff'
  };
  const selectedColor = colorMap[color] || colorMap.indigo;

  return (
    <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center' }} role="status">
      <div
        style={{
          width: selectedSize,
          height: selectedSize,
          border: `${borderSize} solid rgba(255, 255, 255, 0.15)`,
          borderTopColor: selectedColor,
          borderRadius: '50%',
          animation: 'spin-element 0.85s cubic-bezier(0.4, 0, 0.2, 1) infinite'
        }}
      />
      <span className="sr-only">Loading...</span>
      <style>{`
        @keyframes spin-element {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Spinner;
