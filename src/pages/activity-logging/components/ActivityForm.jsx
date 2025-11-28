import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import PetNameInput from './PetNameInput';
import ActivityTypeSelector from './ActivityTypeSelector';
import DurationQuantityInput from './DurationQuantityInput';
import DateTimePicker from './DateTimePicker';
import QuickAddButtons from './QuickAddButtons';

const ActivityForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    petName: '',
    activityType: '',
    amount: '',
    date: '',
    time: ''
  });

  // Error state
  const [errors, setErrors] = useState({});

  // Initialize date and time to current
  useEffect(() => {
    const now = new Date();
    const currentDate = now?.toISOString()?.split('T')?.[0];
    const currentTime = now?.toTimeString()?.slice(0, 5);
    
    setFormData(prev => ({
      ...prev,
      date: currentDate,
      time: currentTime
    }));
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.petName?.trim()) {
      newErrors.petName = 'Pet name is required';
    }

    if (!formData?.activityType) {
      newErrors.activityType = 'Please select an activity type';
    }

    if (!formData?.amount || parseFloat(formData?.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!formData?.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData?.time) {
      newErrors.time = 'Time is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Get existing activities from localStorage
      const existingActivities = JSON.parse(localStorage.getItem('petActivities') || '[]');
      
      // Create new activity
      const newActivity = {
        id: Date.now(),
        petName: formData?.petName?.trim(),
        type: formData?.activityType,
        amount: parseFloat(formData?.amount),
        date: formData?.date,
        time: formData?.time,
        timestamp: new Date(`${formData.date}T${formData.time}`)?.toISOString(),
        createdAt: new Date()?.toISOString()
      };

      // Save to localStorage
      const updatedActivities = [...existingActivities, newActivity];
      localStorage.setItem('petActivities', JSON.stringify(updatedActivities));

      // Show success state
      setShowSuccess(true);
      
      // Navigate to dashboard after short delay
      setTimeout(() => {
        navigate('/today-s-summary-dashboard');
      }, 1000);

    } catch (error) {
      console.error('Error logging activity:', error);
      setErrors({ submit: 'Failed to log activity. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdd = (quickActivity) => {
    setFormData(prev => ({
      ...prev,
      activityType: quickActivity?.type,
      amount: quickActivity?.amount
    }));
    
    // Clear related errors
    setErrors(prev => ({
      ...prev,
      activityType: '',
      amount: ''
    }));
  };

  const resetForm = () => {
    const now = new Date();
    const currentDate = now?.toISOString()?.split('T')?.[0];
    const currentTime = now?.toTimeString()?.slice(0, 5);
    
    setFormData({
      petName: '',
      activityType: '',
      amount: '',
      date: currentDate,
      time: currentTime
    });
    setErrors({});
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center animate-scale-in">
          <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-success-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        <h2 className="text-xl font-semibold text-success">Activity Logged!</h2>
        <p className="text-muted-foreground text-center">
          Redirecting to your dashboard...
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PetNameInput
        value={formData?.petName}
        onChange={(value) => {
          setFormData(prev => ({ ...prev, petName: value }));
          if (errors?.petName) setErrors(prev => ({ ...prev, petName: '' }));
        }}
        error={errors?.petName}
      />
      <ActivityTypeSelector
        value={formData?.activityType}
        onChange={(value) => {
          setFormData(prev => ({ ...prev, activityType: value, amount: '' }));
          if (errors?.activityType) setErrors(prev => ({ ...prev, activityType: '' }));
        }}
        error={errors?.activityType}
      />
      <DurationQuantityInput
        activityType={formData?.activityType}
        value={formData?.amount}
        onChange={(value) => {
          setFormData(prev => ({ ...prev, amount: value }));
          if (errors?.amount) setErrors(prev => ({ ...prev, amount: '' }));
        }}
        error={errors?.amount}
      />
      <DateTimePicker
        date={formData?.date}
        time={formData?.time}
        onDateChange={(value) => {
          setFormData(prev => ({ ...prev, date: value }));
          if (errors?.date) setErrors(prev => ({ ...prev, date: '' }));
        }}
        onTimeChange={(value) => {
          setFormData(prev => ({ ...prev, time: value }));
          if (errors?.time) setErrors(prev => ({ ...prev, time: '' }));
        }}
        dateError={errors?.date}
        timeError={errors?.time}
      />
      <QuickAddButtons
        onQuickAdd={handleQuickAdd}
        disabled={loading}
      />
      {errors?.submit && (
        <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
          <p className="text-sm text-error-foreground">{errors?.submit}</p>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button
          type="submit"
          variant="default"
          size="lg"
          loading={loading}
          disabled={loading}
          fullWidth
          iconName="Plus"
          iconPosition="left"
        >
          {loading ? 'Logging Activity...' : 'Log Activity'}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={resetForm}
          disabled={loading}
          iconName="RotateCcw"
          iconPosition="left"
          className="sm:w-auto"
        >
          Reset
        </Button>
      </div>
    </form>
  );
};

export default ActivityForm;