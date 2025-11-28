import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SummaryStats = ({ activities }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const calculateStats = () => {
    const today = new Date();
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const todayActivities = activities?.filter(activity => {
      const activityDate = new Date(activity.timestamp);
      return activityDate?.toDateString() === today?.toDateString();
    });

    const weekActivities = activities?.filter(activity => {
      const activityDate = new Date(activity.timestamp);
      return activityDate >= thisWeek;
    });

    const monthActivities = activities?.filter(activity => {
      const activityDate = new Date(activity.timestamp);
      return activityDate >= thisMonth;
    });

    const getActivityCount = (activities, type) => {
      return activities?.filter(activity => activity?.type === type)?.length;
    };

    const getTotalDuration = (activities) => {
      return activities?.reduce((total, activity) => total + (activity?.duration || 0), 0);
    };

    return {
      today: {
        total: todayActivities?.length,
        walks: getActivityCount(todayActivities, 'walk'),
        meals: getActivityCount(todayActivities, 'meal'),
        medications: getActivityCount(todayActivities, 'medication'),
        duration: getTotalDuration(todayActivities)
      },
      week: {
        total: weekActivities?.length,
        walks: getActivityCount(weekActivities, 'walk'),
        meals: getActivityCount(weekActivities, 'meal'),
        medications: getActivityCount(weekActivities, 'medication'),
        duration: getTotalDuration(weekActivities)
      },
      month: {
        total: monthActivities?.length,
        walks: getActivityCount(monthActivities, 'walk'),
        meals: getActivityCount(monthActivities, 'meal'),
        medications: getActivityCount(monthActivities, 'medication'),
        duration: getTotalDuration(monthActivities)
      }
    };
  };

  const stats = calculateStats();

  const formatDuration = (minutes) => {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  };

  const StatCard = ({ icon, label, value, color = "text-foreground" }) => (
    <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
      <div className={`p-2 rounded-lg bg-background ${color}`}>
        <Icon name={icon} size={16} />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-semibold text-foreground">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-muted/30 transition-smooth"
      >
        <div className="flex items-center space-x-3">
          <Icon name="BarChart3" size={20} className="text-primary" />
          <h2 className="font-heading font-semibold text-lg">Activity Summary</h2>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </button>
      {isExpanded && (
        <div className="px-4 pb-4 space-y-6">
          {/* Today's Stats */}
          <div>
            <h3 className="font-medium text-foreground mb-3">Today</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <StatCard 
                icon="Activity" 
                label="Total Activities" 
                value={stats?.today?.total}
                color="text-primary"
              />
              <StatCard 
                icon="MapPin" 
                label="Walks" 
                value={stats?.today?.walks}
                color="text-green-600"
              />
              <StatCard 
                icon="Coffee" 
                label="Meals" 
                value={stats?.today?.meals}
                color="text-orange-600"
              />
              <StatCard 
                icon="Clock" 
                label="Duration" 
                value={formatDuration(stats?.today?.duration)}
                color="text-blue-600"
              />
            </div>
          </div>

          {/* This Week */}
          <div>
            <h3 className="font-medium text-foreground mb-3">This Week</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <StatCard 
                icon="Activity" 
                label="Total Activities" 
                value={stats?.week?.total}
                color="text-primary"
              />
              <StatCard 
                icon="MapPin" 
                label="Walks" 
                value={stats?.week?.walks}
                color="text-green-600"
              />
              <StatCard 
                icon="Coffee" 
                label="Meals" 
                value={stats?.week?.meals}
                color="text-orange-600"
              />
              <StatCard 
                icon="Clock" 
                label="Duration" 
                value={formatDuration(stats?.week?.duration)}
                color="text-blue-600"
              />
            </div>
          </div>

          {/* This Month */}
          <div>
            <h3 className="font-medium text-foreground mb-3">This Month</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <StatCard 
                icon="Activity" 
                label="Total Activities" 
                value={stats?.month?.total}
                color="text-primary"
              />
              <StatCard 
                icon="MapPin" 
                label="Walks" 
                value={stats?.month?.walks}
                color="text-green-600"
              />
              <StatCard 
                icon="Coffee" 
                label="Meals" 
                value={stats?.month?.meals}
                color="text-orange-600"
              />
              <StatCard 
                icon="Clock" 
                label="Duration" 
                value={formatDuration(stats?.month?.duration)}
                color="text-blue-600"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SummaryStats;