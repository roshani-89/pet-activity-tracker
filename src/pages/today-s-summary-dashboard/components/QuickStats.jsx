import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStats = ({ stats }) => {
  const quickStatItems = [
    {
      label: 'Streak',
      value: `${stats?.walkStreak} days`,
      icon: 'Flame',
      color: 'text-accent'
    },
    {
      label: 'This Week',
      value: `${stats?.weeklyWalks} walks`,
      icon: 'Calendar',
      color: 'text-primary'
    },
    {
      label: 'Avg Duration',
      value: `${stats?.avgDuration}m`,
      icon: 'Clock',
      color: 'text-secondary'
    },
    {
      label: 'Last Walk',
      value: stats?.lastWalkTime,
      icon: 'MapPin',
      color: 'text-muted-foreground'
    }
  ];

  return (
    <div className="bg-card rounded-xl p-6 shadow-card border border-border">
      <h2 className="font-heading font-semibold text-lg text-foreground mb-4">
        Quick Stats
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStatItems?.map((item, index) => (
          <div key={index} className="text-center">
            <div className="flex justify-center mb-2">
              <Icon 
                name={item?.icon} 
                size={20} 
                className={item?.color}
              />
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              {item?.value}
            </p>
            <p className="text-xs text-muted-foreground">
              {item?.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickStats;