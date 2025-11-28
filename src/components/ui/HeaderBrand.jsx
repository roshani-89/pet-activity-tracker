import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const HeaderBrand = ({ logoSrc, appName = "PetTracker", height = "56px" }) => {
  return (
    <header 
      className="sticky top-0 bg-background border-b border-border z-header"
      style={{ height }}
    >
      <div className="h-full flex items-center justify-center px-4">
        <Link 
          to="/today-s-summary-dashboard" 
          className="flex items-center space-x-2 transition-smooth hover:opacity-80"
        >
          {logoSrc ? (
            <img 
              src={logoSrc} 
              alt={`${appName} logo`}
              className="h-8 w-8"
            />
          ) : (
            <div className="flex items-center justify-center h-8 w-8 bg-primary rounded-lg">
              <Icon 
                name="Heart" 
                size={20} 
                color="var(--color-primary-foreground)" 
                strokeWidth={2}
              />
            </div>
          )}
          <span className="font-heading font-semibold text-xl text-foreground">
            {appName}
          </span>
        </Link>
      </div>
    </header>
  );
};

export default HeaderBrand;