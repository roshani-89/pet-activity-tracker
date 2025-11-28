import React from 'react';
import Icon from '../../../components/AppIcon';


const ConversationStarters = ({ onStartConversation }) => {
  const starters = [
    {
      id: 'feeding',
      icon: 'UtensilsCrossed',
      title: 'Feeding Schedule',
      description: 'Get personalized feeding recommendations',
      prompt: "What\'s the best feeding schedule for my pet?"
    },
    {
      id: 'exercise',
      icon: 'Footprints',
      title: 'Exercise & Walks',
      description: 'Learn about exercise needs and routines',
      prompt: "How much exercise does my pet need daily?"
    },
    {
      id: 'health',
      icon: 'Heart',
      title: 'Health & Wellness',
      description: 'Understand health signs and preventive care',
      prompt: "What health signs should I monitor in my pet?"
    },
    {
      id: 'behavior',
      icon: 'Brain',
      title: 'Behavior Tips',
      description: 'Get advice on training and behavior',
      prompt: "How can I improve my pet\'s behavior?"
    },
    {
      id: 'medication',
      icon: 'Pill',
      title: 'Medication Guide',
      description: 'Learn about medication schedules',
      prompt: "How should I manage my pet\'s medication schedule?"
    },
    {
      id: 'emergency',
      icon: 'AlertTriangle',
      title: 'Emergency Care',
      description: 'Know what to do in emergencies',
      prompt: "What should I do in a pet emergency?"
    }
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
      {/* Welcome Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
          <Icon name="MessageCircle" size={32} color="var(--color-primary-foreground)" />
        </div>
        <div>
          <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
            AI Pet Care Assistant
          </h2>
          <p className="text-muted-foreground text-center max-w-md">
            Get personalized advice for your pet's health, nutrition, exercise, and behavior. I'm here to help with all your pet care questions!
          </p>
        </div>
      </div>
      {/* Conversation Starters Grid */}
      <div className="w-full max-w-2xl">
        <h3 className="text-lg font-heading font-medium text-foreground mb-4 text-center">
          How can I help you today?
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {starters?.map((starter) => (
            <button
              key={starter?.id}
              onClick={() => onStartConversation(starter?.prompt)}
              className="
                p-4 bg-card border border-border rounded-xl
                hover:shadow-card hover:border-primary/20
                transition-smooth text-left group
                focus:outline-none focus:ring-2 focus:ring-ring
              "
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                  <Icon 
                    name={starter?.icon} 
                    size={20} 
                    className="text-primary"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground mb-1 group-hover:text-primary transition-smooth">
                    {starter?.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {starter?.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Quick Tips */}
      <div className="w-full max-w-md text-center">
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Icon name="Lightbulb" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent-foreground">Pro Tip</span>
          </div>
          <p className="text-xs text-muted-foreground">
            I can reference your logged activities to provide personalized advice. 
            The more you track, the better recommendations I can give!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConversationStarters;