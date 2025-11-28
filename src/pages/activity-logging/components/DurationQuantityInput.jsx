import React from 'react';
import Input from '../../../components/ui/Input';

const DurationQuantityInput = ({ activityType, value, onChange, error }) => {
  const getInputConfig = () => {
    switch (activityType) {
      case 'walk':
        return {
          label: 'Duration (minutes)',
          placeholder: 'Enter duration in minutes',
          type: 'number',
          min: 1,
          max: 480
        };
      case 'meal':
        return {
          label: 'Quantity (cups)',
          placeholder: 'Enter quantity in cups',
          type: 'number',
          min: 0.1,
          max: 10,
          step: 0.1
        };
      case 'medication':
        return {
          label: 'Quantity (pills/ml)',
          placeholder: 'Enter quantity',
          type: 'number',
          min: 0.1,
          max: 50,
          step: 0.1
        };
      default:
        return {
          label: 'Amount',
          placeholder: 'Enter amount',
          type: 'number',
          min: 0
        };
    }
  };

  const config = getInputConfig();

  if (!activityType) {
    return (
      <div className="space-y-2">
        <div className="h-16 bg-muted/30 rounded-lg flex items-center justify-center">
          <p className="text-muted-foreground text-sm">Select activity type first</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Input
        label={config?.label}
        type={config?.type}
        placeholder={config?.placeholder}
        value={value}
        onChange={(e) => onChange(e?.target?.value)}
        error={error}
        required
        min={config?.min}
        max={config?.max}
        step={config?.step}
        className="text-lg"
      />
    </div>
  );
};

export default DurationQuantityInput;