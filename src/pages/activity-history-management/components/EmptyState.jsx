import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const EmptyState = ({ hasFilters, onClearFilters }) => {
  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="p-4 bg-muted rounded-full mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
          No activities found
        </h3>
        <p className="text-muted-foreground mb-6 max-w-sm">
          No activities match your current filters. Try adjusting your search criteria or clear all filters.
        </p>
        <Button
          variant="outline"
          onClick={onClearFilters}
          iconName="X"
        >
          Clear All Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="p-4 bg-muted rounded-full mb-4">
        <Icon name="Activity" size={32} className="text-muted-foreground" />
      </div>
      <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
        No activities yet
      </h3>
      <p className="text-muted-foreground mb-6 max-w-sm">
        Start logging your pet's activities to see them here. Track walks, meals, medications, and more.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/activity-logging">
          <Button iconName="Plus">
            Log First Activity
          </Button>
        </Link>
        <Link to="/today-s-summary-dashboard">
          <Button variant="outline">
            View Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default EmptyState;