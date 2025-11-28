import React from 'react';
import Input from '../../../components/ui/Input';

const PetNameInput = ({ value, onChange, error }) => {
  return (
    <div className="space-y-2">
      <Input
        label="Pet Name"
        type="text"
        placeholder="Enter your pet's name"
        value={value}
        onChange={(e) => onChange(e?.target?.value)}
        error={error}
        required
        className="text-lg"
      />
    </div>
  );
};

export default PetNameInput;