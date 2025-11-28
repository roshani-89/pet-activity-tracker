import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import TodaysSummaryDashboard from './pages/today-s-summary-dashboard';
import ActivityHistoryManagement from './pages/activity-history-management';
import AIPetCareChatbot from './pages/ai-pet-care-chatbot';
import SettingsProfileManagement from './pages/settings-profile-management';
import ActivityLogging from './pages/activity-logging';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ActivityHistoryManagement />} />
        <Route path="/today-s-summary-dashboard" element={<TodaysSummaryDashboard />} />
        <Route path="/activity-history-management" element={<ActivityHistoryManagement />} />
        <Route path="/ai-pet-care-chatbot" element={<AIPetCareChatbot />} />
        <Route path="/settings-profile-management" element={<SettingsProfileManagement />} />
        <Route path="/activity-logging" element={<ActivityLogging />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
