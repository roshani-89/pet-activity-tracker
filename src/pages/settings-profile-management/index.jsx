import React, { useState, useEffect } from 'react';

import HeaderBrand from '../../components/ui/HeaderBrand';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PetProfileCard from './components/PetProfileCard';
import NotificationSettings from './components/NotificationSettings';
import DataPrivacySettings from './components/DataPrivacySettings';
import AppPreferences from './components/AppPreferences';
import AddPetModal from './components/AddPetModal';

const SettingsProfileManagement = () => {
  const [activeSection, setActiveSection] = useState('pets');
  const [showAddPetModal, setShowAddPetModal] = useState(false);
  const [expandedPetId, setExpandedPetId] = useState(null);

  // Mock data for pets
  const [pets, setPets] = useState([
    {
      id: '1',
      name: 'Buddy',
      breed: 'golden-retriever',
      age: 3,
      weight: 65.5,
      photo: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&crop=face',
      isActive: true,
      stats: {
        totalWalks: 127,
        totalMeals: 245,
        totalMedications: 12
      }
    },
    {
      id: '2',
      name: 'Luna',
      breed: 'labrador',
      age: 2,
      weight: 55.0,
      photo: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=face',
      isActive: true,
      stats: {
        totalWalks: 89,
        totalMeals: 178,
        totalMedications: 8
      }
    }
  ]);

  // Mock notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    walkReminders: true,
    walkReminderTime: '18:00',
    medicationAlerts: true,
    medicationAlertTime: '08:00',
    mealReminders: false,
    mealReminderTime: '07:00',
    achievementNotifications: true,
    weeklyReports: true
  });

  // Mock app preferences
  const [appPreferences, setAppPreferences] = useState({
    theme: 'auto',
    units: 'imperial',
    dateFormat: 'MM/DD/YYYY',
    language: 'en',
    textSize: 'medium',
    highContrast: false,
    reduceMotion: false,
    screenReader: false,
    keyboardNavigation: false
  });

  const sections = [
    {
      id: 'pets',
      title: 'Pet Profiles',
      icon: 'Heart',
      description: 'Manage your pet information and profiles'
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: 'Bell',
      description: 'Configure alerts and reminders'
    },
    {
      id: 'data',
      title: 'Data & Privacy',
      icon: 'Shield',
      description: 'Export data and manage privacy settings'
    },
    {
      id: 'preferences',
      title: 'App Preferences',
      icon: 'Settings',
      description: 'Customize your app experience'
    }
  ];

  const handleAddPet = (newPet) => {
    setPets(prev => [...prev, newPet]);
  };

  const handleEditPet = (petId, updatedData) => {
    setPets(prev => prev?.map(pet => 
      pet?.id === petId ? { ...pet, ...updatedData } : pet
    ));
  };

  const handleDeletePet = (petId) => {
    setPets(prev => prev?.filter(pet => pet?.id !== petId));
    if (expandedPetId === petId) {
      setExpandedPetId(null);
    }
  };

  const handleToggleExpand = (petId) => {
    setExpandedPetId(expandedPetId === petId ? null : petId);
  };

  const handleExportData = async () => {
    // Mock export functionality
    const data = {
      pets,
      activities: [],
      settings: { notificationSettings, appPreferences }
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pettracker-data-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleClearData = async () => {
    setPets([]);
    setNotificationSettings({
      walkReminders: false,
      walkReminderTime: '18:00',
      medicationAlerts: false,
      medicationAlertTime: '08:00',
      mealReminders: false,
      mealReminderTime: '07:00',
      achievementNotifications: false,
      weeklyReports: false
    });
  };

  const handleBackupData = () => {
    // Mock backup functionality
    console.log('Backup data functionality would be implemented here');
  };

  const handleRestoreData = () => {
    // Mock restore functionality
    console.log('Restore data functionality would be implemented here');
  };

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'pets':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading font-semibold text-xl text-foreground">
                  Pet Profiles
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Manage your pet information and view activity statistics
                </p>
              </div>
              <Button
                variant="default"
                onClick={() => setShowAddPetModal(true)}
                iconName="Plus"
                iconPosition="left"
                iconSize={16}
              >
                Add Pet
              </Button>
            </div>
            <div className="space-y-4">
              {pets?.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Heart" size={32} className="text-muted-foreground" />
                  </div>
                  <h3 className="font-heading font-medium text-lg text-foreground mb-2">
                    No pets added yet
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Add your first pet to start tracking their activities
                  </p>
                  <Button
                    variant="default"
                    onClick={() => setShowAddPetModal(true)}
                    iconName="Plus"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Add Your First Pet
                  </Button>
                </div>
              ) : (
                pets?.map(pet => (
                  <PetProfileCard
                    key={pet?.id}
                    pet={pet}
                    onEdit={handleEditPet}
                    onDelete={handleDeletePet}
                    isExpanded={expandedPetId === pet?.id}
                    onToggleExpand={handleToggleExpand}
                  />
                ))
              )}
            </div>
          </div>
        );

      case 'notifications':
        return (
          <NotificationSettings
            settings={notificationSettings}
            onUpdate={setNotificationSettings}
          />
        );

      case 'data':
        return (
          <DataPrivacySettings
            onExportData={handleExportData}
            onClearData={handleClearData}
            onBackupData={handleBackupData}
            onRestoreData={handleRestoreData}
          />
        );

      case 'preferences':
        return (
          <AppPreferences
            preferences={appPreferences}
            onUpdate={setAppPreferences}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <HeaderBrand appName="PetTracker" logoSrc="" />
      <div className="flex flex-col lg:flex-row lg:max-w-7xl lg:mx-auto">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block lg:w-80 lg:flex-shrink-0 lg:border-r lg:border-border">
          <div className="sticky top-14 p-6 space-y-2">
            <h1 className="font-heading font-bold text-2xl text-foreground mb-6">
              Settings
            </h1>
            
            {sections?.map(section => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`
                  w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-smooth
                  ${activeSection === section?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted text-foreground'
                  }
                `}
              >
                <Icon 
                  name={section?.icon} 
                  size={20}
                  className={activeSection === section?.id ? 'text-primary-foreground' : 'text-muted-foreground'}
                />
                <div>
                  <div className="font-medium">{section?.title}</div>
                  <div className={`text-xs ${
                    activeSection === section?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  }`}>
                    {section?.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Section Selector */}
        <div className="lg:hidden border-b border-border bg-background sticky top-14 z-10">
          <div className="flex overflow-x-auto p-4 space-x-2">
            {sections?.map(section => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`
                  flex-shrink-0 flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth
                  ${activeSection === section?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                <Icon 
                  name={section?.icon} 
                  size={16}
                />
                <span>{section?.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 lg:p-8 pb-20 lg:pb-8">
          {renderSectionContent()}
        </div>
      </div>
      <BottomTabNavigation />
      <AddPetModal
        isOpen={showAddPetModal}
        onClose={() => setShowAddPetModal(false)}
        onAdd={handleAddPet}
      />
    </div>
  );
};

export default SettingsProfileManagement;