import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderBrand from '../../components/ui/HeaderBrand';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import FloatingActionButton from '../../components/ui/FloatingActionButton';
import MetricCard from './components/MetricCard';
import ActivityTimeline from './components/ActivityTimeline';
import WalkReminderBanner from './components/WalkReminderBanner';
import QuickStats from './components/QuickStats';
import PetSelector from './components/PetSelector';
import Icon from '../../components/AppIcon';


const TodaysSummaryDashboard = () => {
  const navigate = useNavigate();
  const [selectedPet, setSelectedPet] = useState(null);
  const [showWalkReminder, setShowWalkReminder] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock data for pets
  const mockPets = [
    {
      id: 1,
      name: "Buddy",
      breed: "Golden Retriever",
      age: 3,
      avatar: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Luna",
      breed: "Border Collie",
      age: 2,
      avatar: "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=100&h=100&fit=crop&crop=face"
    }
  ];

  // Mock data for today's activities
  const mockActivities = [
    {
      id: 1,
      petName: "Buddy",
      type: "walk",
      duration: 45,
      timestamp: new Date(2025, 7, 21, 8, 30),
      notes: "Morning walk in the park"
    },
    {
      id: 2,
      petName: "Buddy",
      type: "meal",
      quantity: 2,
      unit: "cups",
      timestamp: new Date(2025, 7, 21, 9, 0),
      notes: "Breakfast - dry kibble"
    },
    {
      id: 3,
      petName: "Luna",
      type: "medication",
      quantity: 1,
      unit: "tablet",
      timestamp: new Date(2025, 7, 21, 10, 15),
      notes: "Heartworm prevention"
    },
    {
      id: 4,
      petName: "Buddy",
      type: "walk",
      duration: 30,
      timestamp: new Date(2025, 7, 21, 12, 45),
      notes: "Quick lunch walk"
    },
    {
      id: 5,
      petName: "Luna",
      type: "meal",
      quantity: 1.5,
      unit: "cups",
      timestamp: new Date(2025, 7, 21, 13, 30),
      notes: "Lunch - wet food mix"
    }
  ];

  // Mock quick stats
  const mockQuickStats = {
    walkStreak: 7,
    weeklyWalks: 12,
    avgDuration: 38,
    lastWalkTime: "12:45 PM"
  };

  // Calculate metrics from activities
  const calculateMetrics = () => {
    const currentPetActivities = selectedPet 
      ? mockActivities?.filter(activity => activity?.petName === selectedPet?.name)
      : mockActivities;

    const walkActivities = currentPetActivities?.filter(activity => activity?.type === 'walk');
    const mealActivities = currentPetActivities?.filter(activity => activity?.type === 'meal');
    const medicationActivities = currentPetActivities?.filter(activity => activity?.type === 'medication');

    const totalWalkTime = walkActivities?.reduce((total, activity) => total + (activity?.duration || 0), 0);
    const totalMeals = mealActivities?.length;
    const totalMedications = medicationActivities?.length;

    return {
      walkTime: totalWalkTime,
      walkTarget: 120, // 2 hours target
      mealCount: totalMeals,
      mealTarget: 3,
      medicationCount: totalMedications,
      medicationTarget: 2
    };
  };

  const metrics = calculateMetrics();

  // Check for walk reminder at 6 PM
  useEffect(() => {
    const checkWalkReminder = () => {
      const now = new Date();
      const currentHour = now?.getHours();
      
      // Show reminder at 6 PM if no walk logged after 4 PM
      if (currentHour >= 18) {
        const afternoonWalks = mockActivities?.filter(activity => {
          const activityTime = new Date(activity.timestamp);
          return activity?.type === 'walk' && activityTime?.getHours() >= 16;
        });
        
        if (afternoonWalks?.length === 0) {
          setShowWalkReminder(true);
        }
      }
    };

    checkWalkReminder();
    const interval = setInterval(checkWalkReminder, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  // Set default selected pet
  useEffect(() => {
    if (mockPets?.length > 0 && !selectedPet) {
      setSelectedPet(mockPets?.[0]);
    }
  }, [selectedPet]);

  const handlePullToRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const handleMetricCardClick = (metricType) => {
    navigate('/activity-history-management', { 
      state: { filter: metricType } 
    });
  };

  const handleEditActivity = (activity) => {
    navigate('/activity-logging', { 
      state: { editActivity: activity } 
    });
  };

  const handleDeleteActivity = (activityId) => {
    // In a real app, this would delete from state/API
    console.log('Delete activity:', activityId);
  };

  const handleAddPet = () => {
    navigate('/settings-profile-management', { 
      state: { section: 'pets' } 
    });
  };

  const currentPetActivities = selectedPet 
    ? mockActivities?.filter(activity => activity?.petName === selectedPet?.name)
    : mockActivities;

  return (
    <div className="min-h-screen bg-background">
      <HeaderBrand appName="PetTracker" logoSrc="" />
      <WalkReminderBanner
        isVisible={showWalkReminder}
        onDismiss={() => setShowWalkReminder(false)}
        petName={selectedPet?.name}
      />
      <main className="pb-20 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          {/* Pet Selector */}
          <PetSelector
            pets={mockPets}
            selectedPet={selectedPet}
            onPetChange={setSelectedPet}
            onAddPet={handleAddPet}
          />

          {/* Pull to refresh indicator */}
          {isRefreshing && (
            <div className="text-center py-4">
              <div className="inline-flex items-center space-x-2 text-muted-foreground">
                <div className="animate-spin">
                  <Icon name="Loader2" size={16} />
                </div>
                <span className="text-sm">Refreshing...</span>
              </div>
            </div>
          )}

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricCard
              title="Walk Time"
              value={metrics?.walkTime}
              unit="min"
              target={metrics?.walkTarget}
              icon="MapPin"
              color="primary"
              onClick={() => handleMetricCardClick('walk')}
            />
            <MetricCard
              title="Meals"
              value={metrics?.mealCount}
              unit="meals"
              target={metrics?.mealTarget}
              icon="Utensils"
              color="accent"
              onClick={() => handleMetricCardClick('meal')}
            />
            <MetricCard
              title="Medications"
              value={metrics?.medicationCount}
              unit="doses"
              target={metrics?.medicationTarget}
              icon="Pill"
              color="secondary"
              onClick={() => handleMetricCardClick('medication')}
            />
          </div>

          {/* Quick Stats */}
          <QuickStats stats={mockQuickStats} />

          {/* Activity Timeline */}
          <ActivityTimeline
            activities={currentPetActivities}
            onEdit={handleEditActivity}
            onDelete={handleDeleteActivity}
          />
        </div>
      </main>
      <FloatingActionButton onClick={() => navigate('/activity-logging')} />
      <BottomTabNavigation />
    </div>
  );
};

export default TodaysSummaryDashboard;