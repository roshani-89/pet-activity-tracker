import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityCard = ({ 
  activity, 
  onEdit, 
  onDelete, 
  isSelected, 
  onSelect, 
  isBulkMode 
}) => {
  const [showActions, setShowActions] = useState(false);

  const getActivityIcon = (type) => {
    const icons = {
      walk: 'MapPin',
      meal: 'Coffee',
      medication: 'Pill',
      play: 'Gamepad2',
      grooming: 'Scissors',
      vet: 'Stethoscope'
    };
    return icons?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colors = {
      walk: 'text-green-600',
      meal: 'text-orange-600',
      medication: 'text-red-600',
      play: 'text-purple-600',
      grooming: 'text-blue-600',
      vet: 'text-gray-600'
    };
    return colors?.[type] || 'text-gray-600';
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday?.setDate(yesterday?.getDate() - 1);

    const timeStr = date?.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });

    if (date?.toDateString() === today?.toDateString()) {
      return `Today, ${timeStr}`;
    } else if (date?.toDateString() === yesterday?.toDateString()) {
      return `Yesterday, ${timeStr}`;
    } else {
      return `${date?.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      })}, ${timeStr}`;
    }
  };

  const handleCardClick = () => {
    if (isBulkMode) {
      onSelect(activity?.id);
    }
  };

  return (
    <div 
      className={`
        bg-card border border-border rounded-lg p-4 shadow-card transition-smooth
        ${isBulkMode ? 'cursor-pointer' : ''}
        ${isSelected ? 'ring-2 ring-primary border-primary' : 'hover:shadow-floating'}
      `}
      onClick={handleCardClick}
      onMouseEnter={() => !isBulkMode && setShowActions(true)}
      onMouseLeave={() => !isBulkMode && setShowActions(false)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          {isBulkMode && (
            <div className="flex items-center mt-1">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onSelect(activity?.id)}
                className="h-4 w-4 text-primary focus:ring-primary border-border rounded"
              />
            </div>
          )}
          
          <div className={`p-2 rounded-lg bg-muted ${getActivityColor(activity?.type)}`}>
            <Icon name={getActivityIcon(activity?.type)} size={20} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-medium text-foreground capitalize">
                {activity?.type}
              </h3>
              <span className="text-sm text-muted-foreground">•</span>
              <span className="text-sm font-medium text-primary">
                {activity?.petName}
              </span>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
              {activity?.duration && (
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} />
                  <span>{formatDuration(activity?.duration)}</span>
                </div>
              )}
              
              {activity?.quantity && (
                <div className="flex items-center space-x-1">
                  <Icon name="Hash" size={14} />
                  <span>{activity?.quantity}</span>
                </div>
              )}
              
              <div className="flex items-center space-x-1">
                <Icon name="Calendar" size={14} />
                <span>{formatTime(activity?.timestamp)}</span>
              </div>
            </div>
            
            {activity?.notes && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {activity?.notes}
              </p>
            )}
          </div>
        </div>

        {/* Desktop Actions */}
        {!isBulkMode && (
          <div className={`
            hidden lg:flex items-center space-x-2 transition-smooth
            ${showActions ? 'opacity-100' : 'opacity-0'}
          `}>
            <Button
              variant="ghost"
              size="sm"
              iconName="Edit"
              onClick={() => onEdit(activity)}
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="Trash2"
              onClick={() => onDelete(activity?.id)}
            >
              Delete
            </Button>
          </div>
        )}

        {/* Mobile Actions */}
        {!isBulkMode && (
          <div className="lg:hidden">
            <button
              onClick={() => setShowActions(!showActions)}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
            >
              <Icon name="MoreVertical" size={16} />
            </button>
          </div>
        )}
      </div>
      {/* Mobile Action Menu */}
      {!isBulkMode && showActions && (
        <div className="lg:hidden mt-3 pt-3 border-t border-border flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Edit"
            onClick={() => onEdit(activity)}
            className="flex-1"
          >
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Trash2"
            onClick={() => onDelete(activity?.id)}
            className="flex-1"
          >
            Delete
          </Button>
        </div>
      )}
    </div>
  );
};

export default ActivityCard;