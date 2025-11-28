import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const NotificationBanner = ({ 
  message, 
  type = 'info', 
  onDismiss, 
  actionLink,
  actionText = 'View',
  autoHide = false,
  duration = 5000
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoHide && duration > 0) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [autoHide, duration]);

  const handleDismiss = () => {
    setIsVisible(false);
    if (onDismiss) {
      onDismiss();
    }
  };

  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-success/10',
          border: 'border-success/20',
          text: 'text-success-foreground',
          icon: 'CheckCircle'
        };
      case 'warning':
        return {
          bg: 'bg-warning/10',
          border: 'border-warning/20',
          text: 'text-warning-foreground',
          icon: 'AlertTriangle'
        };
      case 'error':
        return {
          bg: 'bg-error/10',
          border: 'border-error/20',
          text: 'text-error-foreground',
          icon: 'AlertCircle'
        };
      case 'info':
      default:
        return {
          bg: 'bg-accent/10',
          border: 'border-accent/20',
          text: 'text-accent-foreground',
          icon: 'Info'
        };
    }
  };

  if (!isVisible || !message) {
    return null;
  }

  const typeStyles = getTypeStyles();

  return (
    <div className={`
      fixed top-14 left-4 right-4 z-notification
      ${typeStyles?.bg} ${typeStyles?.border} ${typeStyles?.text}
      border rounded-lg p-4 shadow-card
      animate-slide-up
      lg:top-16 lg:left-6 lg:right-6
    `}>
      <div className="flex items-start space-x-3">
        <Icon 
          name={typeStyles?.icon} 
          size={20} 
          className="flex-shrink-0 mt-0.5"
        />
        
        <div className="flex-1 min-w-0">
          <p className="text-sm font-body leading-relaxed">
            {message}
          </p>
        </div>

        <div className="flex items-center space-x-2 flex-shrink-0">
          {actionLink && (
            <Link
              to={actionLink}
              className="text-sm font-medium underline hover:no-underline transition-smooth"
              onClick={handleDismiss}
            >
              {actionText}
            </Link>
          )}
          
          <button
            onClick={handleDismiss}
            className="p-1 hover:bg-black/5 rounded transition-smooth"
            aria-label="Dismiss notification"
          >
            <Icon name="X" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationBanner;