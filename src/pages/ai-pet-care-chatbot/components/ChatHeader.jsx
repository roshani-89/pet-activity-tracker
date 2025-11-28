import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatHeader = ({ onClearChat, onSearchChat, messageCount = 0 }) => {
  const navigate = useNavigate();

  return (
    <div className="border-b border-border bg-background px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Left Section - Back button on mobile */}
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/today-s-summary-dashboard')}
            className="lg:hidden"
          >
            <Icon name="ArrowLeft" size={20} />
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Icon name="Bot" size={20} color="var(--color-primary-foreground)" />
            </div>
            <div>
              <h1 className="font-heading font-semibold text-foreground">
                AI Pet Care Assistant
              </h1>
              <p className="text-xs text-muted-foreground">
                {messageCount > 0 ? `${messageCount} messages` : 'Ready to help'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Section - Action buttons */}
        <div className="flex items-center space-x-2">
          {messageCount > 0 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                onClick={onSearchChat}
                className="hidden sm:flex"
              >
                <Icon name="Search" size={18} />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={onClearChat}
              >
                <Icon name="Trash2" size={18} />
              </Button>
            </>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/activity-logging')}
          >
            <Icon name="Plus" size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;