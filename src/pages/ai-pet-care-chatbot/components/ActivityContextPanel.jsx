import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityContextPanel = ({ activities, petName = "Your Pet" }) => {
  const today = new Date()?.toDateString();
  const todayActivities = activities?.filter(activity => 
    new Date(activity.timestamp)?.toDateString() === today
  );

  const getActivitySummary = () => {
    const summary = {
      walks: todayActivities?.filter(a => a?.type === 'walk')?.length,
      meals: todayActivities?.filter(a => a?.type === 'meal')?.length,
      medications: todayActivities?.filter(a => a?.type === 'medication')?.length,
      totalWalkTime: todayActivities?.filter(a => a?.type === 'walk')?.reduce((total, a) => total + (a?.duration || 0), 0)
    };
    return summary;
  };

  const summary = getActivitySummary();
  const lastActivity = todayActivities?.[todayActivities?.length - 1];

  return (
    <div className="hidden lg:block w-80 border-l border-border bg-muted/30 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h3 className="font-heading font-semibold text-foreground mb-2">
            Today's Context
          </h3>
          <p className="text-sm text-muted-foreground">
            {petName}'s activity summary for personalized advice
          </p>
        </div>

        {/* Activity Summary Cards */}
        <div className="space-y-3">
          <div className="bg-background border border-border rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Footprints" size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Walks</p>
                <p className="text-xs text-muted-foreground">
                  {summary?.walks} walks • {summary?.totalWalkTime} min total
                </p>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Icon name="UtensilsCrossed" size={20} className="text-secondary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Meals</p>
                <p className="text-xs text-muted-foreground">
                  {summary?.meals} meals today
                </p>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="Pill" size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Medications</p>
                <p className="text-xs text-muted-foreground">
                  {summary?.medications} doses given
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Last Activity */}
        {lastActivity && (
          <div className="bg-background border border-border rounded-lg p-4">
            <h4 className="text-sm font-medium text-foreground mb-2">Last Activity</h4>
            <div className="flex items-center space-x-2">
              <Icon 
                name={
                  lastActivity?.type === 'walk' ? 'Footprints' :
                  lastActivity?.type === 'meal' ? 'UtensilsCrossed' : 'Pill'
                } 
                size={16} 
                className="text-muted-foreground" 
              />
              <span className="text-sm text-muted-foreground capitalize">
                {lastActivity?.type}
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(lastActivity.timestamp)?.toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
          </div>
        )}

        {/* Smart Suggestions */}
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
          <h4 className="text-sm font-medium text-accent-foreground mb-2">
            Smart Suggestions
          </h4>
          <div className="space-y-2">
            {summary?.walks === 0 && (
              <p className="text-xs text-muted-foreground">
                • No walks logged today - consider asking about exercise needs
              </p>
            )}
            {summary?.meals < 2 && (
              <p className="text-xs text-muted-foreground">
                • Ask about optimal feeding schedules
              </p>
            )}
            {summary?.medications === 0 && (
              <p className="text-xs text-muted-foreground">
                • Get reminders about medication timing
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityContextPanel;