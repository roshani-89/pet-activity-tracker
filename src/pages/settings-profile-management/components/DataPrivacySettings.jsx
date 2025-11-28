import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DataPrivacySettings = ({ onExportData, onClearData, onBackupData, onRestoreData }) => {
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const handleExportData = async () => {
    setIsExporting(true);
    try {
      await onExportData();
    } finally {
      setIsExporting(false);
    }
  };

  const handleClearData = async () => {
    setIsClearing(true);
    try {
      await onClearData();
      setShowClearConfirm(false);
    } finally {
      setIsClearing(false);
    }
  };

  const dataActions = [
    {
      title: 'Export Activity Data',
      description: 'Download all your pet activity data as CSV file',
      icon: 'Download',
      action: handleExportData,
      loading: isExporting,
      variant: 'default'
    },
    {
      title: 'Backup Data',
      description: 'Create a backup of all your data and settings',
      icon: 'Shield',
      action: onBackupData,
      variant: 'outline'
    },
    {
      title: 'Restore Data',
      description: 'Restore data from a previous backup',
      icon: 'Upload',
      action: onRestoreData,
      variant: 'outline'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading font-semibold text-lg text-foreground">
          Data & Privacy
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your data, privacy settings, and account information
        </p>
      </div>
      <div className="space-y-4">
        {dataActions?.map((action, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-card border border-border rounded-lg"
          >
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon 
                  name={action?.icon} 
                  size={20} 
                  className="text-primary"
                />
              </div>
              <div>
                <h4 className="font-heading font-medium text-foreground">
                  {action?.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {action?.description}
                </p>
              </div>
            </div>

            <Button
              variant={action?.variant}
              size="sm"
              onClick={action?.action}
              loading={action?.loading}
              iconName={action?.icon}
              iconPosition="left"
              iconSize={16}
            >
              {action?.loading ? 'Processing...' : action?.title?.split(' ')?.[0]}
            </Button>
          </div>
        ))}
      </div>
      <div className="border-t border-border pt-6">
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon 
              name="AlertTriangle" 
              size={20} 
              className="text-destructive flex-shrink-0 mt-0.5"
            />
            <div className="flex-1">
              <h4 className="font-heading font-medium text-destructive-foreground">
                Danger Zone
              </h4>
              <p className="text-sm text-destructive-foreground/80 mt-1">
                These actions cannot be undone. Please proceed with caution.
              </p>

              {!showClearConfirm ? (
                <Button
                  variant="destructive"
                  size="sm"
                  className="mt-3"
                  onClick={() => setShowClearConfirm(true)}
                  iconName="Trash2"
                  iconPosition="left"
                  iconSize={16}
                >
                  Clear All Data
                </Button>
              ) : (
                <div className="mt-3 p-3 bg-background/50 rounded-lg border border-destructive/30">
                  <p className="text-sm font-medium text-destructive-foreground mb-3">
                    Are you sure you want to delete all data? This action cannot be undone.
                  </p>
                  <div className="flex space-x-2">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={handleClearData}
                      loading={isClearing}
                      iconName="Trash2"
                      iconPosition="left"
                      iconSize={16}
                    >
                      {isClearing ? 'Clearing...' : 'Yes, Delete All'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowClearConfirm(false)}
                      iconName="X"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon 
            name="Info" 
            size={20} 
            className="text-accent flex-shrink-0 mt-0.5"
          />
          <div>
            <h4 className="font-heading font-medium text-accent-foreground">
              Data Storage
            </h4>
            <p className="text-sm text-accent-foreground/80 mt-1">
              All your data is stored locally on your device. We don't collect or store any personal information on our servers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPrivacySettings;