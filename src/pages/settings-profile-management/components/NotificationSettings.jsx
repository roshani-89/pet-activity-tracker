import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const NotificationSettings = ({ settings, onUpdate }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [hasChanges, setHasChanges] = useState(false);

  const handleToggle = (key) => {
    const newSettings = {
      ...localSettings,
      [key]: !localSettings?.[key]
    };
    setLocalSettings(newSettings);
    setHasChanges(true);
  };

  const handleTimeChange = (key, value) => {
    const newSettings = {
      ...localSettings,
      [key]: value
    };
    setLocalSettings(newSettings);
    setHasChanges(true);
  };

  const handleSave = () => {
    onUpdate(localSettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    setLocalSettings(settings);
    setHasChanges(false);
  };

  const notificationItems = [
    {
      key: 'walkReminders',
      title: 'Walk Reminders',
      description: 'Get notified when it\'s time for a walk',
      icon: 'MapPin',
      timeKey: 'walkReminderTime'
    },
    {
      key: 'medicationAlerts',
      title: 'Medication Alerts',
      description: 'Never miss medication schedules',
      icon: 'Pill',
      timeKey: 'medicationAlertTime'
    },
    {
      key: 'mealReminders',
      title: 'Meal Reminders',
      description: 'Stay on top of feeding schedules',
      icon: 'Coffee',
      timeKey: 'mealReminderTime'
    },
    {
      key: 'achievementNotifications',
      title: 'Achievement Notifications',
      description: 'Celebrate milestones and streaks',
      icon: 'Award',
      timeKey: null
    },
    {
      key: 'weeklyReports',
      title: 'Weekly Reports',
      description: 'Get weekly activity summaries',
      icon: 'BarChart3',
      timeKey: null
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Notification Settings
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Manage when and how you receive notifications
          </p>
        </div>
        
        {hasChanges && (
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              iconName="RotateCcw"
              iconPosition="left"
              iconSize={16}
            >
              Reset
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleSave}
              iconName="Check"
              iconPosition="left"
              iconSize={16}
            >
              Save
            </Button>
          </div>
        )}
      </div>
      <div className="space-y-4">
        {notificationItems?.map((item) => (
          <div
            key={item?.key}
            className="flex items-start space-x-4 p-4 bg-card border border-border rounded-lg"
          >
            <div className="flex-shrink-0 mt-1">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  className="text-accent"
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-medium text-foreground">
                    {item?.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item?.description}
                  </p>
                </div>

                <Checkbox
                  checked={localSettings?.[item?.key]}
                  onChange={() => handleToggle(item?.key)}
                  size="lg"
                />
              </div>

              {item?.timeKey && localSettings?.[item?.key] && (
                <div className="mt-3 pt-3 border-t border-border">
                  <Input
                    label="Reminder Time"
                    type="time"
                    value={localSettings?.[item?.timeKey]}
                    onChange={(e) => handleTimeChange(item?.timeKey, e?.target?.value)}
                    className="max-w-xs"
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon 
            name="AlertTriangle" 
            size={20} 
            className="text-warning flex-shrink-0 mt-0.5"
          />
          <div>
            <h4 className="font-heading font-medium text-warning-foreground">
              System Notifications
            </h4>
            <p className="text-sm text-warning-foreground/80 mt-1">
              Make sure notifications are enabled in your device settings to receive alerts.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-2"
              iconName="Settings"
              iconPosition="left"
              iconSize={16}
            >
              Open System Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;