import React from 'react';
import NotificationBanner from '../../../components/ui/NotificationBanner';

const WalkReminderBanner = ({ 
  isVisible, 
  onDismiss, 
  petName = "your pet" 
}) => {
  if (!isVisible) return null;

  return (
    <NotificationBanner
      type="warning"
      message={`Time for ${petName}'s evening walk! Don't forget to log it when you're done.`}
      actionLink="/activity-logging"
      actionText="Log Walk"
      onDismiss={onDismiss}
      autoHide={false}
    />
  );
};

export default WalkReminderBanner;