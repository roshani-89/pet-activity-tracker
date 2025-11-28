import React from 'react';
import Select from '../../../components/ui/Select';


const ActivityTypeSelector = ({ value, onChange, error }) => {
  const activityOptions = [
    { 
      value: 'walk', 
      label: 'Walk',
      description: 'Exercise and outdoor activity'
    },
    { 
      value: 'meal', 
      label: 'Meal',
      description: 'Feeding time'
    },
    { 
      value: 'medication', 
      label: 'Medication',
      description: 'Medicine or supplements'
    }
  ];

  return (
    <div className="space-y-2">
      <Select
        label="Activity Type"
        placeholder="Select activity type"
        options={activityOptions}
        value={value}
        onChange={onChange}
        error={error}
        required
        className="text-lg"
      />
    </div>
  );
};

export default ActivityTypeSelector;