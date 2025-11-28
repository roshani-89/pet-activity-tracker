import React, { useState } from 'react';
import Image from '../../../components/AppImage';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PetProfileCard = ({ pet, onEdit, onDelete, isExpanded, onToggleExpand }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: pet?.name,
    breed: pet?.breed,
    age: pet?.age,
    weight: pet?.weight,
    photo: pet?.photo
  });

  const breedOptions = [
    { value: 'golden-retriever', label: 'Golden Retriever' },
    { value: 'labrador', label: 'Labrador' },
    { value: 'german-shepherd', label: 'German Shepherd' },
    { value: 'bulldog', label: 'Bulldog' },
    { value: 'poodle', label: 'Poodle' },
    { value: 'beagle', label: 'Beagle' },
    { value: 'rottweiler', label: 'Rottweiler' },
    { value: 'yorkshire-terrier', label: 'Yorkshire Terrier' },
    { value: 'mixed', label: 'Mixed Breed' },
    { value: 'other', label: 'Other' }
  ];

  const handleSave = () => {
    onEdit(pet?.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: pet?.name,
      breed: pet?.breed,
      age: pet?.age,
      weight: pet?.weight,
      photo: pet?.photo
    });
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card transition-smooth">
      <div 
        className="p-4 cursor-pointer"
        onClick={() => !isEditing && onToggleExpand(pet?.id)}
      >
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={pet?.photo}
              alt={`${pet?.name} profile`}
              className="w-16 h-16 rounded-full object-cover border-2 border-border"
            />
            {pet?.isActive && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-background flex items-center justify-center">
                <div className="w-2 h-2 bg-background rounded-full"></div>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-3">
                <Input
                  label="Pet Name"
                  type="text"
                  value={editData?.name}
                  onChange={(e) => handleInputChange('name', e?.target?.value)}
                  placeholder="Enter pet name"
                  required
                />
                <Select
                  label="Breed"
                  options={breedOptions}
                  value={editData?.breed}
                  onChange={(value) => handleInputChange('breed', value)}
                  placeholder="Select breed"
                  searchable
                />
              </div>
            ) : (
              <>
                <h3 className="font-heading font-semibold text-lg text-foreground truncate">
                  {pet?.name}
                </h3>
                <p className="text-muted-foreground text-sm capitalize">
                  {pet?.breed?.replace('-', ' ')} • {pet?.age} years old
                </p>
              </>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {!isEditing && (
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e?.stopPropagation();
                  setIsEditing(true);
                }}
                iconName="Edit2"
                iconSize={16}
              >
                <span className="sr-only">Edit {pet?.name}</span>
              </Button>
            )}
            
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e?.stopPropagation();
                onToggleExpand(pet?.id);
              }}
              iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
              iconSize={16}
            >
              <span className="sr-only">{isExpanded ? 'Collapse' : 'Expand'} details</span>
            </Button>
          </div>
        </div>

        {isEditing && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="grid grid-cols-2 gap-3 mb-4">
              <Input
                label="Age (years)"
                type="number"
                value={editData?.age}
                onChange={(e) => handleInputChange('age', parseInt(e?.target?.value) || 0)}
                placeholder="Age"
                min="0"
                max="30"
              />
              <Input
                label="Weight (lbs)"
                type="number"
                value={editData?.weight}
                onChange={(e) => handleInputChange('weight', parseFloat(e?.target?.value) || 0)}
                placeholder="Weight"
                min="0"
                max="300"
              />
            </div>

            <div className="flex space-x-2">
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
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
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
      {isExpanded && !isEditing && (
        <div className="px-4 pb-4 border-t border-border">
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-2xl font-heading font-bold text-primary">
                {pet?.stats?.totalWalks}
              </div>
              <div className="text-sm text-muted-foreground">Total Walks</div>
            </div>
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-2xl font-heading font-bold text-accent">
                {pet?.stats?.totalMeals}
              </div>
              <div className="text-sm text-muted-foreground">Total Meals</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-3">
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-2xl font-heading font-bold text-secondary">
                {pet?.stats?.totalMedications}
              </div>
              <div className="text-sm text-muted-foreground">Medications</div>
            </div>
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-2xl font-heading font-bold text-success">
                {pet?.weight} lbs
              </div>
              <div className="text-sm text-muted-foreground">Current Weight</div>
            </div>
          </div>

          <div className="flex space-x-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="Activity"
              iconPosition="left"
              iconSize={16}
            >
              View History
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(pet?.id)}
              iconName="Trash2"
              iconSize={16}
            >
              <span className="sr-only">Delete {pet?.name}</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetProfileCard;