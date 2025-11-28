import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderBrand from '../../components/ui/HeaderBrand';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import FloatingActionButton from '../../components/ui/FloatingActionButton';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';
import ConversationStarters from './components/ConversationStarters';
import ActivityContextPanel from './components/ActivityContextPanel';
import ChatHeader from './components/ChatHeader';

const AIPetCareChatbot = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [petName, setPetName] = useState('Buddy');

  // Mock activity data for context
  const mockActivities = [
    {
      id: 1,
      type: 'walk',
      duration: 30,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      notes: 'Morning walk in the park'
    },
    {
      id: 2,
      type: 'meal',
      quantity: '1 cup',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      notes: 'Breakfast - dry kibble'
    },
    {
      id: 3,
      type: 'medication',
      quantity: '1 tablet',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      notes: 'Daily vitamin supplement'
    }
  ];

  // Load chat history from localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem('petcare-chat-history');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (error) {
        console.error('Error loading chat history:', error);
      }
    }

    const savedPetName = localStorage.getItem('petcare-pet-name');
    if (savedPetName) {
      setPetName(savedPetName);
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if (messages?.length > 0) {
      localStorage.setItem('petcare-chat-history', JSON.stringify(messages));
    }
  }, [messages]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // AI Response Generator
  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage?.toLowerCase();
    
    // Context-aware responses based on activities
    const todayActivities = mockActivities?.filter(activity => 
      new Date(activity.timestamp)?.toDateString() === new Date()?.toDateString()
    );
    
    const walkCount = todayActivities?.filter(a => a?.type === 'walk')?.length;
    const mealCount = todayActivities?.filter(a => a?.type === 'meal')?.length;
    const medicationCount = todayActivities?.filter(a => a?.type === 'medication')?.length;

    if (lowerMessage?.includes('walk') || lowerMessage?.includes('exercise')) {
      return {
        content: `Great question about exercise! I can see ${petName} has had ${walkCount} walk${walkCount !== 1 ? 's' : ''} today. \n\nFor most dogs, I recommend:\n• 30-60 minutes of daily exercise\n• 2-3 walks per day\n• Mix of physical and mental stimulation\n\nBased on ${petName}'s activity, ${walkCount === 0 ? 'it might be time for a walk!' : 'you\'re doing great with the exercise routine!'}`,
        suggestions: walkCount === 0 ? [
          { text: 'Log a walk now', action: () => navigate('/activity-logging') },
          { text: 'Set walk reminders', action: () => navigate('/settings-profile-management') }
        ] : []
      };
    }

    if (lowerMessage?.includes('feed') || lowerMessage?.includes('meal') || lowerMessage?.includes('food')) {
      return {
        content: `I see ${petName} has had ${mealCount} meal${mealCount !== 1 ? 's' : ''} today. Here's what I recommend:\n\n• Adult dogs: 2 meals per day\n• Puppies: 3-4 meals per day\n• Consistent timing (8-12 hours apart)\n• Measure portions based on weight\n\n${mealCount < 2 ? 'Consider logging the next meal to maintain a good schedule!' : 'You\'re maintaining a good feeding routine!'}`,
        suggestions: mealCount < 2 ? [
          { text: 'Log a meal', action: () => navigate('/activity-logging') },
          { text: 'View feeding history', action: () => navigate('/activity-history-management') }
        ] : []
      };
    }

    if (lowerMessage?.includes('medication') || lowerMessage?.includes('medicine') || lowerMessage?.includes('pill')) {
      return {
        content: `I can see ${petName} has received ${medicationCount} medication dose${medicationCount !== 1 ? 's' : ''} today.\n\nMedication tips:\n• Give at consistent times daily\n• Follow vet's exact instructions\n• Monitor for side effects\n• Never skip doses\n\n${medicationCount === 0 ? 'Don\'t forget to give any scheduled medications!' : 'Great job staying on top of the medication schedule!'}`,
        suggestions: [
          { text: 'Log medication', action: () => navigate('/activity-logging') },
          { text: 'Set medication reminders', action: () => navigate('/settings-profile-management') }
        ]
      };
    }

    if (lowerMessage?.includes('health') || lowerMessage?.includes('sick') || lowerMessage?.includes('symptoms')) {
      return {
        content: `Here are key health signs to monitor in ${petName}:\n\n🔴 Emergency signs:\n• Difficulty breathing\n• Severe vomiting/diarrhea\n• Loss of consciousness\n• Severe injury\n\n🟡 Concerning signs:\n• Loss of appetite (24+ hours)\n• Lethargy\n• Changes in bathroom habits\n• Excessive panting\n\nAlways consult your vet for health concerns!`,
        suggestions: [
          { text: 'Find emergency vet', action: null },
          { text: 'Log health symptoms', action: () => navigate('/activity-logging') }
        ]
      };
    }

    if (lowerMessage?.includes('behavior') || lowerMessage?.includes('training') || lowerMessage?.includes('bad')) {
      return {
        content: `Behavior training tips for ${petName}:\n\n✅ Positive reinforcement works best:\n• Reward good behavior immediately\n• Use treats, praise, or play\n• Be consistent with commands\n• Practice patience\n\n❌ Avoid:\n• Punishment or yelling\n• Inconsistent rules\n• Training when stressed\n\nConsistent daily training sessions of 5-10 minutes are most effective!`,
        suggestions: [
          { text: 'Log training session', action: () => navigate('/activity-logging') },
          { text: 'View behavior patterns', action: () => navigate('/activity-history-management') }
        ]
      };
    }

    // Default response
    return {
      content: `I'm here to help with ${petName}'s care! I can provide advice on:\n\n• Feeding schedules and nutrition\n• Exercise and walk routines\n• Medication management\n• Health monitoring\n• Behavior and training\n• Emergency care guidance\n\nWhat specific aspect of ${petName}'s care would you like to discuss?`,
      suggestions: [
        { text: 'Feeding advice', action: null },
        { text: 'Exercise tips', action: null },
        { text: 'Health monitoring', action: null }
      ]
    };
  };

  const handleSendMessage = async (messageContent) => {
    const userMessage = {
      id: Date.now(),
      content: messageContent,
      isUser: true,
      timestamp: new Date(),
      status: 'sent'
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(messageContent);
      const aiMessage = {
        id: Date.now() + 1,
        content: aiResponse?.content,
        isUser: false,
        timestamp: new Date(),
        suggestions: aiResponse?.suggestions
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleClearChat = () => {
    setMessages([]);
    localStorage.removeItem('petcare-chat-history');
  };

  const handleSearchChat = () => {
    // Implement search functionality
    console.log('Search chat functionality');
  };

  const handleStartConversation = (prompt) => {
    handleSendMessage(prompt);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <HeaderBrand appName="PetTracker" logoSrc="/logo.png" />
      <div className="flex-1 flex overflow-hidden">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <ChatHeader 
            onClearChat={handleClearChat}
            onSearchChat={handleSearchChat}
            messageCount={messages?.length}
          />

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto">
            {messages?.length === 0 ? (
              <ConversationStarters onStartConversation={handleStartConversation} />
            ) : (
              <div className="p-4 space-y-4 pb-20 lg:pb-4">
                {messages?.map((message) => (
                  <ChatMessage
                    key={message?.id}
                    message={message}
                    isUser={message?.isUser}
                    timestamp={message?.timestamp}
                    status={message?.status}
                    avatar={message?.isUser ? "/user-avatar.png" : "/ai-avatar.png"}
                  />
                ))}
                
                {isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Chat Input */}
          <ChatInput 
            onSendMessage={handleSendMessage}
            disabled={isTyping}
            placeholder={`Ask about ${petName}'s care...`}
          />
        </div>

        {/* Activity Context Panel - Desktop Only */}
        <ActivityContextPanel 
          activities={mockActivities}
          petName={petName}
        />
      </div>
      {/* Mobile Navigation */}
      <BottomTabNavigation />
      {/* Floating Action Button */}
      <FloatingActionButton 
        onClick={() => navigate('/activity-logging')}
        position="bottom-right"
      />
    </div>
  );
};

export default AIPetCareChatbot;