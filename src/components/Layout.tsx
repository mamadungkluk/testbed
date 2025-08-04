import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import LandingPage from '../pages/LandingPage';
import ActivitiesPage from '../pages/ActivitiesPage';
import DocumentationPage from '../pages/DocumentationPage';
import ModelsPage from '../pages/ModelsPage';
import SurveyPage from '../pages/SurveyPage';
import ResearchersPage from '../pages/ResearchersPage';

const Layout: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900 transition-all duration-500">
        <Navbar />
        <main className="relative">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/documentation" element={<DocumentationPage />} />
            <Route path="/models" element={<ModelsPage />} />
            <Route path="/survey" element={<SurveyPage />} />
            <Route path="/researchers" element={<ResearchersPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default Layout;