import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const EditActivityModal = ({ activity, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    petName: '',
    type: '',
    duration: '',
    quantity: '',
    notes: '',
    date: '',
    time: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const activityTypeOptions = [
    { value: 'walk', label: 'Walk' },
    { value: 'meal', label: 'Meal' },
    { value: 'medication', label: 'Medication' },
    { value: 'play', label: 'Play Time' },
    { value: 'grooming', label: 'Grooming' },
    { value: 'vet', label: 'Vet Visit' }
  ];

  useEffect(() => {
    if (activity && isOpen) {
      const activityDate = new Date(activity.timestamp);
      setFormData({
        petName: activity?.petName || '',
        type: activity?.type || '',
        duration: activity?.duration?.toString() || '',
        quantity: activity?.quantity?.toString() || '',
        notes: activity?.notes || '',
        date: activityDate?.toISOString()?.split('T')?.[0],
        time: activityDate?.toTimeString()?.slice(0, 5)
      });
      setErrors({});
    }
  }, [activity, isOpen]);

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

    if (!formData?.petName?.trim()) {
      newErrors.petName = 'Pet name is required';
    }

    if (!formData?.type) {
      newErrors.type = 'Activity type is required';
    }

    if (!formData?.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData?.time) {
      newErrors.time = 'Time is required';
    }

    if (formData?.duration && (isNaN(formData?.duration) || parseInt(formData?.duration) < 0)) {
      newErrors.duration = 'Duration must be a positive number';
    }

    if (formData?.quantity && (isNaN(formData?.quantity) || parseInt(formData?.quantity) < 0)) {
      newErrors.quantity = 'Quantity must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const timestamp = new Date(`${formData.date}T${formData.time}`)?.toISOString();
      
      const updatedActivity = {
        ...activity,
        petName: formData?.petName?.trim(),
        type: formData?.type,
        duration: formData?.duration ? parseInt(formData?.duration) : null,
        quantity: formData?.quantity ? parseInt(formData?.quantity) : null,
        notes: formData?.notes?.trim(),
        timestamp,
        updatedAt: new Date()?.toISOString()
      };

      await onSave(updatedActivity);
      onClose();
    } catch (error) {
      console.error('Error saving activity:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      petName: '',
      type: '',
      duration: '',
      quantity: '',
      notes: '',
      date: '',
      time: ''
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={handleClose}
      />
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-background border border-border rounded-lg shadow-modal w-full max-w-md max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="font-heading font-semibold text-lg">Edit Activity</h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
              aria-label="Close modal"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="space-y-4">
              <Input
                label="Pet Name"
                type="text"
                placeholder="Enter pet name"
                value={formData?.petName}
                onChange={(e) => handleInputChange('petName', e?.target?.value)}
                error={errors?.petName}
                required
              />

              <Select
                label="Activity Type"
                options={activityTypeOptions}
                value={formData?.type}
                onChange={(value) => handleInputChange('type', value)}
                error={errors?.type}
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Date"
                  type="date"
                  value={formData?.date}
                  onChange={(e) => handleInputChange('date', e?.target?.value)}
                  error={errors?.date}
                  required
                />
                <Input
                  label="Time"
                  type="time"
                  value={formData?.time}
                  onChange={(e) => handleInputChange('time', e?.target?.value)}
                  error={errors?.time}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Duration (minutes)"
                  type="number"
                  placeholder="30"
                  value={formData?.duration}
                  onChange={(e) => handleInputChange('duration', e?.target?.value)}
                  error={errors?.duration}
                  min="0"
                />
                <Input
                  label="Quantity"
                  type="number"
                  placeholder="1"
                  value={formData?.quantity}
                  onChange={(e) => handleInputChange('quantity', e?.target?.value)}
                  error={errors?.quantity}
                  min="0"
                />
              </div>

              <Input
                label="Notes"
                type="text"
                placeholder="Additional notes (optional)"
                value={formData?.notes}
                onChange={(e) => handleInputChange('notes', e?.target?.value)}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-border flex space-x-3">
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              loading={loading}
              className="flex-1"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditActivityModal;