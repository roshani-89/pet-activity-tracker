import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ 
  title, 
  value, 
  unit, 
  target, 
  icon, 
  color = 'primary',
  onClick 
}) => {
  const percentage = target > 0 ? Math.min((value / target) * 100, 100) : 0;
  
  const getStatusColor = () => {
    if (percentage >= 100) return 'text-success';
    if (percentage >= 70) return 'text-warning';
    return 'text-error';
  };

  const getProgressColor = () => {
    if (percentage >= 100) return 'stroke-success';
    if (percentage >= 70) return 'stroke-warning';
    return 'stroke-error';
  };

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div 
      className={`
        bg-card rounded-xl p-6 shadow-card border border-border
        transition-smooth hover:shadow-floating cursor-pointer
        ${onClick ? 'hover:scale-[1.02]' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg bg-${color}/10`}>
            <Icon 
              name={icon} 
              size={20} 
              className={`text-${color}`}
            />
          </div>
          <h3 className="font-heading font-semibold text-foreground">
            {title}
          </h3>
        </div>
        <span className={`text-sm font-medium ${getStatusColor()}`}>
          {percentage?.toFixed(0)}%
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-baseline space-x-2 mb-2">
            <span className="text-3xl font-bold text-foreground">
              {value}
            </span>
            <span className="text-sm text-muted-foreground">
              {unit}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Target: {target} {unit}
          </p>
        </div>

        <div className="relative w-20 h-20">
          <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-muted/20"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className={`${getProgressColor()} transition-all duration-1000 ease-out`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-xs font-bold ${getStatusColor()}`}>
              {percentage?.toFixed(0)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;