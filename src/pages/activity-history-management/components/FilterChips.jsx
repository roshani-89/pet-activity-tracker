import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll }) => {
  const getFilterChips = () => {
    const chips = [];
    
    if (activeFilters?.dateFrom || activeFilters?.dateTo) {
      const dateRange = `${activeFilters?.dateFrom || 'Start'} - ${activeFilters?.dateTo || 'End'}`;
      chips?.push({
        key: 'dateRange',
        label: `Date: ${dateRange}`,
        onRemove: () => {
          onRemoveFilter('dateFrom');
          onRemoveFilter('dateTo');
        }
      });
    }
    
    if (activeFilters?.activityType && activeFilters?.activityType !== 'all') {
      chips?.push({
        key: 'activityType',
        label: `Type: ${activeFilters?.activityType}`,
        onRemove: () => onRemoveFilter('activityType')
      });
    }
    
    if (activeFilters?.pet && activeFilters?.pet !== 'all') {
      chips?.push({
        key: 'pet',
        label: `Pet: ${activeFilters?.pet}`,
        onRemove: () => onRemoveFilter('pet')
      });
    }
    
    if (activeFilters?.durationMin || activeFilters?.durationMax) {
      const duration = `${activeFilters?.durationMin || '0'}-${activeFilters?.durationMax || '∞'} min`;
      chips?.push({
        key: 'duration',
        label: `Duration: ${duration}`,
        onRemove: () => {
          onRemoveFilter('durationMin');
          onRemoveFilter('durationMax');
        }
      });
    }
    
    if (activeFilters?.todayOnly) {
      chips?.push({
        key: 'todayOnly',
        label: 'Today Only',
        onRemove: () => onRemoveFilter('todayOnly')
      });
    }
    
    if (activeFilters?.completedOnly) {
      chips?.push({
        key: 'completedOnly',
        label: 'Completed Only',
        onRemove: () => onRemoveFilter('completedOnly')
      });
    }
    
    return chips;
  };

  const chips = getFilterChips();

  if (chips?.length === 0) {
    return null;
  }

  return (
    <div className="px-4 py-3 bg-muted/30 border-b border-border">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-muted-foreground">
          Active Filters ({chips?.length})
        </span>
        <button
          onClick={onClearAll}
          className="text-sm text-primary hover:text-primary/80 transition-smooth"
        >
          Clear All
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {chips?.map((chip) => (
          <div
            key={chip?.key}
            className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
          >
            <span>{chip?.label}</span>
            <button
              onClick={chip?.onRemove}
              className="hover:bg-primary/20 rounded-full p-0.5 transition-smooth"
              aria-label={`Remove ${chip?.label} filter`}
            >
              <Icon name="X" size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterChips;