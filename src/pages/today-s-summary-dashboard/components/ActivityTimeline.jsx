import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityTimeline = ({ activities, onEdit, onDelete }) => {
  const [swipedItem, setSwipedItem] = useState(null);

  const getActivityIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'walk':
        return 'MapPin';
      case 'meal':
        return 'Utensils';
      case 'medication':
        return 'Pill';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'walk':
        return 'text-primary';
      case 'meal':
        return 'text-accent';
      case 'medication':
        return 'text-secondary';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  };

  const handleSwipe = (activityId) => {
    setSwipedItem(swipedItem === activityId ? null : activityId);
  };

  if (!activities || activities?.length === 0) {
    return (
      <div className="bg-card rounded-xl p-8 shadow-card border border-border text-center">
        <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
        <h3 className="font-heading font-semibold text-foreground mb-2">
          No Activities Today
        </h3>
        <p className="text-muted-foreground mb-4">
          Start logging your pet's activities to see them here
        </p>
        <Button variant="outline" iconName="Plus" iconPosition="left">
          Log First Activity
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl shadow-card border border-border">
      <div className="p-6 border-b border-border">
        <h2 className="font-heading font-semibold text-xl text-foreground">
          Today's Activities
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {activities?.length} activities logged
        </p>
      </div>
      <div className="divide-y divide-border">
        {activities?.map((activity, index) => (
          <div
            key={activity?.id}
            className={`
              relative overflow-hidden transition-smooth
              ${swipedItem === activity?.id ? 'bg-muted/50' : 'hover:bg-muted/30'}
            `}
          >
            <div
              className="flex items-center p-4 cursor-pointer lg:cursor-default"
              onClick={() => handleSwipe(activity?.id)}
            >
              <div className="flex items-center space-x-4 flex-1 min-w-0">
                <div className={`p-2 rounded-lg bg-muted ${getActivityColor(activity?.type)}`}>
                  <Icon 
                    name={getActivityIcon(activity?.type)} 
                    size={20}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-foreground capitalize">
                      {activity?.type}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {formatTime(activity?.timestamp)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {activity?.petName}
                    </span>
                    {activity?.duration && (
                      <span>
                        {formatDuration(activity?.duration)}
                      </span>
                    )}
                    {activity?.quantity && (
                      <span>
                        {activity?.quantity} {activity?.unit || 'units'}
                      </span>
                    )}
                  </div>

                  {activity?.notes && (
                    <p className="text-sm text-muted-foreground mt-1 truncate">
                      {activity?.notes}
                    </p>
                  )}
                </div>
              </div>

              {/* Desktop hover actions */}
              <div className="hidden lg:flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-smooth">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Edit"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onEdit(activity);
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Trash2"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onDelete(activity?.id);
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>

            {/* Mobile swipe actions */}
            {swipedItem === activity?.id && (
              <div className="lg:hidden absolute inset-y-0 right-0 flex items-center bg-muted border-l border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Edit"
                  className="h-full rounded-none px-4"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onEdit(activity);
                    setSwipedItem(null);
                  }}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Trash2"
                  className="h-full rounded-none px-4 text-error hover:text-error"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onDelete(activity?.id);
                    setSwipedItem(null);
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTimeline;