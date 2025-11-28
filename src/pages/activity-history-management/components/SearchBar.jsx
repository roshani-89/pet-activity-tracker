import React from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const SearchBar = ({ searchTerm, onSearchChange, onFilterToggle, filterCount = 0 }) => {
  return (
    <div className="sticky top-14 bg-background border-b border-border z-10 p-4">
      <div className="flex items-center space-x-3">
        <div className="flex-1 relative">
          <Input
            type="search"
            placeholder="Search activities..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="pr-10"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <Icon name="Search" size={18} className="text-muted-foreground" />
          </div>
        </div>
        
        <button
          onClick={onFilterToggle}
          className={`
            relative p-2 rounded-lg border transition-smooth
            ${filterCount > 0 
              ? 'bg-primary text-primary-foreground border-primary' 
              : 'bg-background text-foreground border-border hover:bg-muted'
            }
          `}
          aria-label="Toggle filters"
        >
          <Icon name="Filter" size={20} />
          {filterCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-medium rounded-full h-5 w-5 flex items-center justify-center min-w-[20px]">
              {filterCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default SearchBar;