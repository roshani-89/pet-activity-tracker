import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AddPetModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    age: '',
    weight: '',
    photo: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const defaultPhotos = [
    'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=400&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&h=400&fit=crop&crop=face'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Pet name is required';
    }

    if (!formData?.breed) {
      newErrors.breed = 'Please select a breed';
    }

    if (!formData?.age || formData?.age < 0 || formData?.age > 30) {
      newErrors.age = 'Please enter a valid age (0-30 years)';
    }

    if (!formData?.weight || formData?.weight < 0 || formData?.weight > 300) {
      newErrors.weight = 'Please enter a valid weight (0-300 lbs)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const newPet = {
        ...formData,
        age: parseInt(formData?.age),
        weight: parseFloat(formData?.weight),
        photo: formData?.photo || defaultPhotos?.[Math.floor(Math.random() * defaultPhotos?.length)],
        id: Date.now()?.toString(),
        isActive: true,
        stats: {
          totalWalks: 0,
          totalMeals: 0,
          totalMedications: 0
        }
      };

      await onAdd(newPet);
      handleClose();
    } catch (error) {
      console.error('Error adding pet:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      breed: '',
      age: '',
      weight: '',
      photo: ''
    });
    setErrors({});
    setIsSubmitting(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-modal">
      <div className="bg-background rounded-lg shadow-modal w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-heading font-semibold text-xl text-foreground">
            Add New Pet
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            iconName="X"
            iconSize={20}
          >
            <span className="sr-only">Close modal</span>
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Pet Name"
            type="text"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            placeholder="Enter your pet's name"
            error={errors?.name}
            required
          />

          <Select
            label="Breed"
            options={breedOptions}
            value={formData?.breed}
            onChange={(value) => handleInputChange('breed', value)}
            placeholder="Select breed"
            error={errors?.breed}
            searchable
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Age (years)"
              type="number"
              value={formData?.age}
              onChange={(e) => handleInputChange('age', e?.target?.value)}
              placeholder="Age"
              error={errors?.age}
              min="0"
              max="30"
              required
            />

            <Input
              label="Weight (lbs)"
              type="number"
              value={formData?.weight}
              onChange={(e) => handleInputChange('weight', e?.target?.value)}
              placeholder="Weight"
              error={errors?.weight}
              min="0"
              max="300"
              step="0.1"
              required
            />
          </div>

          <Input
            label="Photo URL (Optional)"
            type="url"
            value={formData?.photo}
            onChange={(e) => handleInputChange('photo', e?.target?.value)}
            placeholder="https://example.com/photo.jpg"
            description="Leave empty to use a default photo"
          />

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={handleClose}
              disabled={isSubmitting}
              iconName="X"
              iconPosition="left"
              iconSize={16}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              fullWidth
              loading={isSubmitting}
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
            >
              {isSubmitting ? 'Adding...' : 'Add Pet'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPetModal;