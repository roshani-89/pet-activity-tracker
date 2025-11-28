import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const BulkActionBar = ({ 
  selectedCount, 
  onSelectAll, 
  onDeselectAll, 
  onBulkDelete, 
  onBulkExport, 
  onExitBulkMode,
  totalCount 
}) => {
  const allSelected = selectedCount === totalCount && totalCount > 0;

  return (
    <div className="sticky top-20 bg-primary text-primary-foreground p-4 shadow-card z-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onExitBulkMode}
            className="p-2 hover:bg-primary-foreground/10 rounded-lg transition-smooth"
            aria-label="Exit bulk mode"
          >
            <Icon name="X" size={20} />
          </button>
          
          <span className="font-medium">
            {selectedCount} of {totalCount} selected
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={allSelected ? onDeselectAll : onSelectAll}
            className="text-primary-foreground hover:bg-primary-foreground/10"
          >
            {allSelected ? 'Deselect All' : 'Select All'}
          </Button>
          
          {selectedCount > 0 && (
            <>
              <Button
                variant="ghost"
                size="sm"
                iconName="Download"
                onClick={onBulkExport}
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                Export
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                iconName="Trash2"
                onClick={onBulkDelete}
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                Delete
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BulkActionBar;