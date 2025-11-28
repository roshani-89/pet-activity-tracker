import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ChatMessage = ({ message, isUser, timestamp, status, avatar }) => {
  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end space-x-2`}>
        {!isUser && (
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center mb-1">
            {avatar ? (
              <Image 
                src={avatar} 
                alt="AI Assistant" 
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <Icon name="Bot" size={16} color="var(--color-primary-foreground)" />
            )}
          </div>
        )}
        
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div
            className={`
              px-4 py-3 rounded-2xl max-w-full break-words
              ${isUser 
                ? 'bg-primary text-primary-foreground rounded-br-md' 
                : 'bg-muted text-muted-foreground rounded-bl-md'
              }
            `}
          >
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {message?.content}
            </p>
            
            {message?.suggestions && message?.suggestions?.length > 0 && (
              <div className="mt-3 space-y-2">
                {message?.suggestions?.map((suggestion, index) => (
                  <button
                    key={index}
                    className="block w-full text-left px-3 py-2 text-xs bg-background/20 hover:bg-background/30 rounded-lg transition-smooth"
                    onClick={() => suggestion?.action && suggestion?.action()}
                  >
                    {suggestion?.text}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className={`flex items-center mt-1 space-x-1 ${isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
            <span className="text-xs text-muted-foreground">
              {formatTime(timestamp)}
            </span>
            
            {isUser && status && (
              <div className="flex items-center">
                {status === 'sending' && (
                  <Icon name="Clock" size={12} className="text-muted-foreground" />
                )}
                {status === 'sent' && (
                  <Icon name="Check" size={12} className="text-muted-foreground" />
                )}
                {status === 'delivered' && (
                  <Icon name="CheckCheck" size={12} className="text-primary" />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;