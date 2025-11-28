import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const FloatingActionButton = ({ 
  onClick, 
  loading = false, 
  disabled = false, 
  position = 'bottom-right' 
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate('/activity-logging');
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom-left':
        return 'bottom-20 left-4 lg:bottom-4 lg:left-4';
      case 'bottom-center':
        return 'bottom-20 left-1/2 transform -translate-x-1/2 lg:bottom-4';
      case 'bottom-right':
      default:
        return 'bottom-20 right-4 lg:bottom-4 lg:right-4';
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || loading}
      className={`
        fixed z-floating
        h-14 w-14 rounded-full
        bg-primary text-primary-foreground
        shadow-floating hover:shadow-modal
        transition-smooth
        flex items-center justify-center
        disabled:opacity-50 disabled:cursor-not-allowed
        hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
        ${getPositionClasses()}
      `}
      aria-label="Log Activity"
    >
      {loading ? (
        <div className="animate-spin">
          <Icon name="Loader2" size={24} strokeWidth={2} />
        </div>
      ) : (
        <Icon name="Plus" size={24} strokeWidth={2.5} />
      )}
    </button>
  );
};

export default FloatingActionButton;