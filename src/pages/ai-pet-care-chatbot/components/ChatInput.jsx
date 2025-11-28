import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatInput = ({ onSendMessage, disabled = false, placeholder = "Ask about your pet's care..." }) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef(null);

  const quickSuggestions = [
    "How often should I walk my dog?",
    "What\'s a healthy feeding schedule?",
    "Signs of illness to watch for",
    "Exercise tips for indoor pets"
  ];

  useEffect(() => {
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef?.current?.scrollHeight, 120)}px`;
    }
  }, [message]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    onSendMessage(suggestion);
  };

  const handleInputChange = (e) => {
    setMessage(e?.target?.value);
    setIsTyping(e?.target?.value?.length > 0);
  };

  return (
    <div className="border-t border-border bg-background p-4 space-y-3">
      {/* Quick Suggestions */}
      <div className="flex flex-wrap gap-2">
        {quickSuggestions?.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => handleSuggestionClick(suggestion)}
            className="px-3 py-1.5 text-xs bg-muted hover:bg-muted/80 text-muted-foreground rounded-full transition-smooth"
            disabled={disabled}
          >
            {suggestion}
          </button>
        ))}
      </div>
      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="
              w-full px-4 py-3 pr-12 
              bg-muted border border-border rounded-2xl 
              text-foreground placeholder-muted-foreground
              resize-none overflow-y-auto
              focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-smooth
            "
            style={{ minHeight: '48px', maxHeight: '120px' }}
          />
          
          {/* Character count or typing indicator */}
          {isTyping && (
            <div className="absolute bottom-2 right-3 text-xs text-muted-foreground">
              {message?.length}/500
            </div>
          )}
        </div>

        <Button
          type="submit"
          variant="default"
          size="icon"
          disabled={!message?.trim() || disabled}
          className="h-12 w-12 rounded-full flex-shrink-0"
        >
          <Icon name="Send" size={20} />
        </Button>
      </form>
    </div>
  );
};

export default ChatInput;