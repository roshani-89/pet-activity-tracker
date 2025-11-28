import React from 'react';
import { Helmet } from 'react-helmet';
import HeaderBrand from '../../components/ui/HeaderBrand';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import ActivityForm from './components/ActivityForm';
import Icon from '../../components/AppIcon';

const ActivityLogging = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Log Activity - PetTracker</title>
        <meta name="description" content="Log your pet's daily activities including walks, meals, and medications" />
      </Helmet>

      <HeaderBrand appName="PetTracker" logoSrc="" />

      <main className="pb-20 lg:pb-8">
        <div className="max-w-2xl mx-auto px-4 py-6">
          {/* Page Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Icon name="Plus" size={24} className="text-primary" strokeWidth={2.5} />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Log Activity
            </h1>
            <p className="text-muted-foreground">
              Record your pet's daily activities to track their health and routine
            </p>
          </div>

          {/* Activity Form Card */}
          <div className="bg-card border border-border rounded-xl shadow-card p-6">
            <ActivityForm />
          </div>

          {/* Tips Section */}
          <div className="mt-8 p-4 bg-accent/5 border border-accent/10 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Lightbulb" size={20} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-foreground mb-1">Quick Tips</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Use quick-add buttons for common activities</li>
                  <li>• Date and time default to current moment</li>
                  <li>• All activities are automatically saved to your history</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BottomTabNavigation />
    </div>
  );
};

export default ActivityLogging;