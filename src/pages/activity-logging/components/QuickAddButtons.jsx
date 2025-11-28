import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickAddButtons = ({ onQuickAdd, disabled }) => {
  const quickActions = [
    {
      id: 'quick-walk',
      label: '15-min Walk',
      icon: 'MapPin',
      activity: {
        type: 'walk',
        amount: '15'
      }
    },
    {
      id: 'morning-meal',
      label: 'Morning Meal',
      icon: 'Coffee',
      activity: {
        type: 'meal',
        amount: '1'
      }
    },
    {
      id: 'evening-meal',
      label: 'Evening Meal',
      icon: 'Sunset',
      activity: {
        type: 'meal',
        amount: '1'
      }
    }
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <Icon name="Zap" size={16} className="text-accent" />
        <h3 className="text-sm font-medium text-foreground">Quick Add</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {quickActions?.map((action) => (
          <Button
            key={action?.id}
            variant="outline"
            size="sm"
            onClick={() => onQuickAdd(action?.activity)}
            disabled={disabled}
            iconName={action?.icon}
            iconPosition="left"
            iconSize={16}
            className="justify-start h-12"
          >
            {action?.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickAddButtons;