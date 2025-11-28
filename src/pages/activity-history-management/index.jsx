import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderBrand from '../../components/ui/HeaderBrand';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import FloatingActionButton from '../../components/ui/FloatingActionButton';
import NotificationBanner from '../../components/ui/NotificationBanner';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import FilterChips from './components/FilterChips';
import ActivityCard from './components/ActivityCard';
import BulkActionBar from './components/BulkActionBar';
import SummaryStats from './components/SummaryStats';
import EmptyState from './components/EmptyState';
import EditActivityModal from './components/EditActivityModal';
import Button from '../../components/ui/Button';


const ActivityHistoryManagement = () => {
  const navigate = useNavigate();
  
  // Mock data for activities
  const mockActivities = [
    {
      id: 1,
      petName: "Buddy",
      type: "walk",
      duration: 45,
      timestamp: new Date(2025, 7, 21, 8, 30)?.toISOString(),
      notes: "Morning walk in the park. Buddy was very energetic today."
    },
    {
      id: 2,
      petName: "Luna",
      type: "meal",
      quantity: 1,
      timestamp: new Date(2025, 7, 21, 7, 0)?.toISOString(),
      notes: "Breakfast - dry food with chicken treats"
    },
    {
      id: 3,
      petName: "Buddy",
      type: "medication",
      quantity: 1,
      timestamp: new Date(2025, 7, 21, 9, 15)?.toISOString(),
      notes: "Daily vitamin supplement"
    },
    {
      id: 4,
      petName: "Max",
      type: "play",
      duration: 30,
      timestamp: new Date(2025, 7, 20, 16, 45)?.toISOString(),
      notes: "Fetch in the backyard"
    },
    {
      id: 5,
      petName: "Luna",
      type: "grooming",
      duration: 60,
      timestamp: new Date(2025, 7, 20, 14, 0)?.toISOString(),
      notes: "Full grooming session - bath, nail trim, brushing"
    },
    {
      id: 6,
      petName: "Bella",
      type: "vet",
      duration: 90,
      timestamp: new Date(2025, 7, 19, 10, 30)?.toISOString(),
      notes: "Annual checkup - all good!"
    },
    {
      id: 7,
      petName: "Buddy",
      type: "walk",
      duration: 30,
      timestamp: new Date(2025, 7, 19, 18, 0)?.toISOString(),
      notes: "Evening walk around the neighborhood"
    },
    {
      id: 8,
      petName: "Max",
      type: "meal",
      quantity: 1,
      timestamp: new Date(2025, 7, 19, 17, 30)?.toISOString(),
      notes: "Dinner - wet food with vegetables"
    }
  ];

  // State management
  const [activities, setActivities] = useState(mockActivities);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    activityType: 'all',
    pet: 'all',
    durationMin: '',
    durationMax: '',
    sortBy: 'date_desc',
    todayOnly: false,
    completedOnly: false
  });
  const [appliedFilters, setAppliedFilters] = useState({});
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [editingActivity, setEditingActivity] = useState(null);
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(false);

  // Filter and search logic
  const filteredActivities = useMemo(() => {
    let filtered = activities;

    // Apply search
    if (searchTerm) {
      const searchLower = searchTerm?.toLowerCase();
      filtered = filtered?.filter(activity =>
        activity?.petName?.toLowerCase()?.includes(searchLower) ||
        activity?.type?.toLowerCase()?.includes(searchLower) ||
        (activity?.notes && activity?.notes?.toLowerCase()?.includes(searchLower))
      );
    }

    // Apply filters
    if (appliedFilters?.dateFrom) {
      const fromDate = new Date(appliedFilters.dateFrom);
      filtered = filtered?.filter(activity => new Date(activity.timestamp) >= fromDate);
    }

    if (appliedFilters?.dateTo) {
      const toDate = new Date(appliedFilters.dateTo);
      toDate?.setHours(23, 59, 59, 999);
      filtered = filtered?.filter(activity => new Date(activity.timestamp) <= toDate);
    }

    if (appliedFilters?.activityType && appliedFilters?.activityType !== 'all') {
      filtered = filtered?.filter(activity => activity?.type === appliedFilters?.activityType);
    }

    if (appliedFilters?.pet && appliedFilters?.pet !== 'all') {
      filtered = filtered?.filter(activity => 
        activity?.petName?.toLowerCase() === appliedFilters?.pet?.toLowerCase()
      );
    }

    if (appliedFilters?.durationMin) {
      filtered = filtered?.filter(activity => 
        activity?.duration && activity?.duration >= parseInt(appliedFilters?.durationMin)
      );
    }

    if (appliedFilters?.durationMax) {
      filtered = filtered?.filter(activity => 
        activity?.duration && activity?.duration <= parseInt(appliedFilters?.durationMax)
      );
    }

    if (appliedFilters?.todayOnly) {
      const today = new Date()?.toDateString();
      filtered = filtered?.filter(activity => 
        new Date(activity.timestamp)?.toDateString() === today
      );
    }

    // Apply sorting
    const sortBy = appliedFilters?.sortBy || 'date_desc';
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'date_asc':
          return new Date(a.timestamp) - new Date(b.timestamp);
        case 'date_desc':
          return new Date(b.timestamp) - new Date(a.timestamp);
        case 'activity_type':
          return a?.type?.localeCompare(b?.type);
        case 'duration_desc':
          return (b?.duration || 0) - (a?.duration || 0);
        case 'duration_asc':
          return (a?.duration || 0) - (b?.duration || 0);
        default:
          return new Date(b.timestamp) - new Date(a.timestamp);
      }
    });

    return filtered;
  }, [activities, searchTerm, appliedFilters]);

  // Get active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (appliedFilters?.dateFrom || appliedFilters?.dateTo) count++;
    if (appliedFilters?.activityType && appliedFilters?.activityType !== 'all') count++;
    if (appliedFilters?.pet && appliedFilters?.pet !== 'all') count++;
    if (appliedFilters?.durationMin || appliedFilters?.durationMax) count++;
    if (appliedFilters?.todayOnly) count++;
    if (appliedFilters?.completedOnly) count++;
    return count;
  }, [appliedFilters]);

  // Filter handlers
  const handleApplyFilters = () => {
    setAppliedFilters({ ...filters });
    setShowFilterPanel(false);
    setNotification({
      message: 'Filters applied successfully',
      type: 'success',
      autoHide: true
    });
  };

  const handleClearFilters = () => {
    const defaultFilters = {
      dateFrom: '',
      dateTo: '',
      activityType: 'all',
      pet: 'all',
      durationMin: '',
      durationMax: '',
      sortBy: 'date_desc',
      todayOnly: false,
      completedOnly: false
    };
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
    setShowFilterPanel(false);
  };

  const handleRemoveFilter = (filterKey) => {
    const newFilters = { ...appliedFilters };
    if (filterKey === 'dateFrom' || filterKey === 'dateTo') {
      newFilters.dateFrom = '';
      newFilters.dateTo = '';
    } else if (filterKey === 'durationMin' || filterKey === 'durationMax') {
      newFilters.durationMin = '';
      newFilters.durationMax = '';
    } else {
      newFilters[filterKey] = filterKey === 'activityType' || filterKey === 'pet' ? 'all' : false;
    }
    setAppliedFilters(newFilters);
    setFilters(newFilters);
  };

  // Activity handlers
  const handleEditActivity = (activity) => {
    setEditingActivity(activity);
  };

  const handleSaveActivity = async (updatedActivity) => {
    setLoading(true);
    try {
      setActivities(prev => 
        prev?.map(activity => 
          activity?.id === updatedActivity?.id ? updatedActivity : activity
        )
      );
      setNotification({
        message: 'Activity updated successfully',
        type: 'success',
        autoHide: true
      });
    } catch (error) {
      setNotification({
        message: 'Failed to update activity',
        type: 'error',
        autoHide: true
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteActivity = (activityId) => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      setActivities(prev => prev?.filter(activity => activity?.id !== activityId));
      setNotification({
        message: 'Activity deleted successfully',
        type: 'success',
        autoHide: true
      });
    }
  };

  // Bulk action handlers
  const handleToggleBulkMode = () => {
    setIsBulkMode(!isBulkMode);
    setSelectedActivities([]);
  };

  const handleSelectActivity = (activityId) => {
    setSelectedActivities(prev => 
      prev?.includes(activityId)
        ? prev?.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  const handleSelectAll = () => {
    setSelectedActivities(filteredActivities?.map(activity => activity?.id));
  };

  const handleDeselectAll = () => {
    setSelectedActivities([]);
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedActivities?.length} activities?`)) {
      setActivities(prev => 
        prev?.filter(activity => !selectedActivities?.includes(activity?.id))
      );
      setSelectedActivities([]);
      setIsBulkMode(false);
      setNotification({
        message: `${selectedActivities?.length} activities deleted successfully`,
        type: 'success',
        autoHide: true
      });
    }
  };

  const handleBulkExport = () => {
    const selectedData = activities?.filter(activity => 
      selectedActivities?.includes(activity?.id)
    );
    
    const csvContent = [
      ['Pet Name', 'Activity Type', 'Duration (min)', 'Quantity', 'Date', 'Time', 'Notes'],
      ...selectedData?.map(activity => [
        activity?.petName,
        activity?.type,
        activity?.duration || '',
        activity?.quantity || '',
        new Date(activity.timestamp)?.toLocaleDateString(),
        new Date(activity.timestamp)?.toLocaleTimeString(),
        activity?.notes || ''
      ])
    ]?.map(row => row?.join(','))?.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pet-activities-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    a?.click();
    window.URL?.revokeObjectURL(url);

    setNotification({
      message: `${selectedActivities?.length} activities exported successfully`,
      type: 'success',
      autoHide: true
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <HeaderBrand appName="PetTracker" logoSrc="/logo.png" />
      {notification && (
        <NotificationBanner
          message={notification?.message}
          type={notification?.type}
          autoHide={notification?.autoHide}
          actionLink=""
          onDismiss={() => setNotification(null)}
        />
      )}
      <div className="pb-20 lg:pb-4">
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onFilterToggle={() => setShowFilterPanel(true)}
          filterCount={activeFilterCount}
        />

        <FilterChips
          activeFilters={appliedFilters}
          onRemoveFilter={handleRemoveFilter}
          onClearAll={handleClearFilters}
        />

        {isBulkMode && (
          <BulkActionBar
            selectedCount={selectedActivities?.length}
            totalCount={filteredActivities?.length}
            onSelectAll={handleSelectAll}
            onDeselectAll={handleDeselectAll}
            onBulkDelete={handleBulkDelete}
            onBulkExport={handleBulkExport}
            onExitBulkMode={handleToggleBulkMode}
          />
        )}

        <div className="p-4 space-y-4">
          <SummaryStats activities={activities} />

          {/* Action Bar */}
          <div className="flex items-center justify-between">
            <h1 className="font-heading font-bold text-2xl text-foreground">
              Activity History
            </h1>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                onClick={() => {
                  // Export all activities
                  const csvContent = [
                    ['Pet Name', 'Activity Type', 'Duration (min)', 'Quantity', 'Date', 'Time', 'Notes'],
                    ...filteredActivities?.map(activity => [
                      activity?.petName,
                      activity?.type,
                      activity?.duration || '',
                      activity?.quantity || '',
                      new Date(activity.timestamp)?.toLocaleDateString(),
                      new Date(activity.timestamp)?.toLocaleTimeString(),
                      activity?.notes || ''
                    ])
                  ]?.map(row => row?.join(','))?.join('\n');

                  const blob = new Blob([csvContent], { type: 'text/csv' });
                  const url = window.URL?.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `all-activities-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
                  a?.click();
                  window.URL?.revokeObjectURL(url);
                }}
              >
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="CheckSquare"
                onClick={handleToggleBulkMode}
              >
                Select
              </Button>
            </div>
          </div>

          {/* Activities List */}
          {filteredActivities?.length > 0 ? (
            <div className="space-y-3">
              {filteredActivities?.map((activity) => (
                <ActivityCard
                  key={activity?.id}
                  activity={activity}
                  onEdit={handleEditActivity}
                  onDelete={handleDeleteActivity}
                  isSelected={selectedActivities?.includes(activity?.id)}
                  onSelect={handleSelectActivity}
                  isBulkMode={isBulkMode}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              hasFilters={activeFilterCount > 0 || searchTerm}
              onClearFilters={handleClearFilters}
            />
          )}
        </div>
      </div>
      <FilterPanel
        isOpen={showFilterPanel}
        onClose={() => setShowFilterPanel(false)}
        filters={filters}
        onFiltersChange={setFilters}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />
      <EditActivityModal
        activity={editingActivity}
        isOpen={!!editingActivity}
        onClose={() => setEditingActivity(null)}
        onSave={handleSaveActivity}
      />
      <FloatingActionButton onClick={() => navigate('/activity-logging')} />
      <BottomTabNavigation />
    </div>
  );
};

export default ActivityHistoryManagement;