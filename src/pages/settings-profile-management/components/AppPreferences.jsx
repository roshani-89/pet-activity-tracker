import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AppPreferences = ({ preferences, onUpdate }) => {
  const [localPreferences, setLocalPreferences] = useState(preferences);
  const [hasChanges, setHasChanges] = useState(false);

  const themeOptions = [
    { value: 'light', label: 'Light Theme' },
    { value: 'dark', label: 'Dark Theme' },
    { value: 'auto', label: 'System Default' }
  ];

  const unitOptions = [
    { value: 'metric', label: 'Metric (kg, km)' },
    { value: 'imperial', label: 'Imperial (lbs, miles)' }
  ];

  const dateFormatOptions = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (UK)' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
    { value: 'it', label: 'Italiano' }
  ];

  const textSizeOptions = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
    { value: 'extra-large', label: 'Extra Large' }
  ];

  const handleSelectChange = (key, value) => {
    const newPreferences = {
      ...localPreferences,
      [key]: value
    };
    setLocalPreferences(newPreferences);
    setHasChanges(true);
  };

  const handleCheckboxChange = (key) => {
    const newPreferences = {
      ...localPreferences,
      [key]: !localPreferences?.[key]
    };
    setLocalPreferences(newPreferences);
    setHasChanges(true);
  };

  const handleSave = () => {
    onUpdate(localPreferences);
    setHasChanges(false);
  };

  const handleReset = () => {
    setLocalPreferences(preferences);
    setHasChanges(false);
  };

  const preferenceGroups = [
    {
      title: 'Appearance',
      icon: 'Palette',
      items: [
        {
          type: 'select',
          key: 'theme',
          label: 'Theme',
          description: 'Choose your preferred color theme',
          options: themeOptions
        },
        {
          type: 'select',
          key: 'textSize',
          label: 'Text Size',
          description: 'Adjust text size for better readability',
          options: textSizeOptions
        },
        {
          type: 'checkbox',
          key: 'highContrast',
          label: 'High Contrast Mode',
          description: 'Increase contrast for better visibility'
        }
      ]
    },
    {
      title: 'Units & Format',
      icon: 'Settings2',
      items: [
        {
          type: 'select',
          key: 'units',
          label: 'Measurement Units',
          description: 'Choose your preferred measurement system',
          options: unitOptions
        },
        {
          type: 'select',
          key: 'dateFormat',
          label: 'Date Format',
          description: 'Select how dates should be displayed',
          options: dateFormatOptions
        },
        {
          type: 'select',
          key: 'language',
          label: 'Language',
          description: 'Choose your preferred language',
          options: languageOptions
        }
      ]
    },
    {
      title: 'Accessibility',
      icon: 'Accessibility',
      items: [
        {
          type: 'checkbox',
          key: 'reduceMotion',
          label: 'Reduce Motion',
          description: 'Minimize animations and transitions'
        },
        {
          type: 'checkbox',
          key: 'screenReader',
          label: 'Screen Reader Support',
          description: 'Optimize for screen reader compatibility'
        },
        {
          type: 'checkbox',
          key: 'keyboardNavigation',
          label: 'Enhanced Keyboard Navigation',
          description: 'Improve keyboard accessibility'
        }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">
            App Preferences
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Customize your app experience and accessibility settings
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
      <div className="space-y-6">
        {preferenceGroups?.map((group, groupIndex) => (
          <div key={groupIndex} className="space-y-4">
            <div className="flex items-center space-x-2">
              <Icon 
                name={group?.icon} 
                size={20} 
                className="text-primary"
              />
              <h4 className="font-heading font-medium text-foreground">
                {group?.title}
              </h4>
            </div>

            <div className="space-y-4 pl-7">
              {group?.items?.map((item, itemIndex) => (
                <div key={itemIndex} className="space-y-2">
                  {item?.type === 'select' ? (
                    <Select
                      label={item?.label}
                      description={item?.description}
                      options={item?.options}
                      value={localPreferences?.[item?.key]}
                      onChange={(value) => handleSelectChange(item?.key, value)}
                    />
                  ) : (
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        checked={localPreferences?.[item?.key]}
                        onChange={() => handleCheckboxChange(item?.key)}
                        className="mt-1"
                      />
                      <div>
                        <label className="font-body font-medium text-foreground">
                          {item?.label}
                        </label>
                        <p className="text-sm text-muted-foreground">
                          {item?.description}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon 
            name="Lightbulb" 
            size={20} 
            className="text-accent flex-shrink-0 mt-0.5"
          />
          <div>
            <h4 className="font-heading font-medium text-accent-foreground">
              Preview Changes
            </h4>
            <p className="text-sm text-accent-foreground/80 mt-1">
              Most changes take effect immediately. Some settings may require restarting the app.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppPreferences;