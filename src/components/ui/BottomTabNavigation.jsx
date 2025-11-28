import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = ({ 
  tabs = [], 
  activeTab, 
  onTabChange, 
  notifications = {} 
}) => {
  const location = useLocation();
  
  const defaultTabs = [
    {
      id: 'today',
      label: 'Today',
      icon: 'Home',
      path: '/today-s-summary-dashboard',
      badgeCount: 0
    },
    {
      id: 'chat',
      label: 'Chat',
      icon: 'MessageCircle',
      path: '/ai-pet-care-chatbot',
      badgeCount: 0
    },
    {
      id: 'history',
      label: 'History',
      icon: 'Clock',
      path: '/activity-history-management',
      badgeCount: 0
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'Settings',
      path: '/settings-profile-management',
      badgeCount: 0
    }
  ];

  const navigationTabs = tabs?.length > 0 ? tabs : defaultTabs;

  const isActiveTab = (tabPath) => {
    return location?.pathname === tabPath;
  };

  const handleTabClick = (tab) => {
    if (onTabChange) {
      onTabChange(tab);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-navigation lg:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {navigationTabs?.map((tab) => {
          const isActive = isActiveTab(tab?.path);
          const badgeCount = notifications?.[tab?.id] || tab?.badgeCount || 0;
          
          return (
            <Link
              key={tab?.id}
              to={tab?.path}
              onClick={() => handleTabClick(tab)}
              className={`
                flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 
                transition-smooth relative
                ${isActive 
                  ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }
              `}
              style={{ minHeight: '44px' }}
            >
              <div className="relative">
                <Icon 
                  name={tab?.icon} 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {badgeCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-medium rounded-full h-5 w-5 flex items-center justify-center min-w-[20px] animate-scale-in">
                    {badgeCount > 99 ? '99+' : badgeCount}
                  </span>
                )}
              </div>
              <span className={`
                text-xs font-caption mt-1 truncate w-full text-center
                ${isActive ? 'font-medium' : 'font-normal'}
              `}>
                {tab?.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomTabNavigation;