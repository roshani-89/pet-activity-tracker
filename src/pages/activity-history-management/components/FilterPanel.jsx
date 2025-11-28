import React from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFiltersChange, 
  onApplyFilters, 
  onClearFilters 
}) => {
  const activityTypeOptions = [
    { value: 'all', label: 'All Activities' },
    { value: 'walk', label: 'Walk' },
    { value: 'meal', label: 'Meal' },
    { value: 'medication', label: 'Medication' },
    { value: 'play', label: 'Play Time' },
    { value: 'grooming', label: 'Grooming' },
    { value: 'vet', label: 'Vet Visit' }
  ];

  const petOptions = [
    { value: 'all', label: 'All Pets' },
    { value: 'buddy', label: 'Buddy' },
    { value: 'luna', label: 'Luna' },
    { value: 'max', label: 'Max' },
    { value: 'bella', label: 'Bella' }
  ];

  const sortOptions = [
    { value: 'date_desc', label: 'Newest First' },
    { value: 'date_asc', label: 'Oldest First' },
    { value: 'activity_type', label: 'Activity Type' },
    { value: 'duration_desc', label: 'Longest Duration' },
    { value: 'duration_asc', label: 'Shortest Duration' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />
      {/* Filter Panel */}
      <div className={`
        fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 
        transform transition-transform duration-300 ease-out
        lg:fixed lg:top-14 lg:right-0 lg:bottom-0 lg:w-80 lg:border-l lg:border-t-0
        ${isOpen ? 'translate-y-0' : 'translate-y-full lg:translate-y-0 lg:translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-heading font-semibold text-lg">Filters</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
              aria-label="Close filters"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          {/* Filter Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Date Range */}
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Date Range</h4>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="date"
                  label="From"
                  value={filters?.dateFrom}
                  onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
                />
                <Input
                  type="date"
                  label="To"
                  value={filters?.dateTo}
                  onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
                />
              </div>
            </div>

            {/* Activity Type */}
            <div className="space-y-3">
              <Select
                label="Activity Type"
                options={activityTypeOptions}
                value={filters?.activityType}
                onChange={(value) => handleFilterChange('activityType', value)}
              />
            </div>

            {/* Pet Selection */}
            <div className="space-y-3">
              <Select
                label="Pet"
                options={petOptions}
                value={filters?.pet}
                onChange={(value) => handleFilterChange('pet', value)}
              />
            </div>

            {/* Duration Range */}
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Duration (minutes)</h4>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="number"
                  label="Min"
                  placeholder="0"
                  value={filters?.durationMin}
                  onChange={(e) => handleFilterChange('durationMin', e?.target?.value)}
                />
                <Input
                  type="number"
                  label="Max"
                  placeholder="120"
                  value={filters?.durationMax}
                  onChange={(e) => handleFilterChange('durationMax', e?.target?.value)}
                />
              </div>
            </div>

            {/* Sort Options */}
            <div className="space-y-3">
              <Select
                label="Sort By"
                options={sortOptions}
                value={filters?.sortBy}
                onChange={(value) => handleFilterChange('sortBy', value)}
              />
            </div>

            {/* Additional Options */}
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Options</h4>
              <div className="space-y-2">
                <Checkbox
                  label="Show only today's activities"
                  checked={filters?.todayOnly}
                  onChange={(e) => handleFilterChange('todayOnly', e?.target?.checked)}
                />
                <Checkbox
                  label="Include completed activities only"
                  checked={filters?.completedOnly}
                  onChange={(e) => handleFilterChange('completedOnly', e?.target?.checked)}
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-border space-y-3">
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onClearFilters}
                className="flex-1"
              >
                Clear All
              </Button>
              <Button
                onClick={onApplyFilters}
                className="flex-1"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;