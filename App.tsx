
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import IntroAnimation from './components/IntroAnimation';
import ChatBot from './components/ChatBot';
import CounsellorWidget from './components/CounsellorWidget';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import StudentDashboardLayout from './pages/dashboard/Layout';
import StudentDashboardHome from './pages/dashboard/Home';
import StudentSettings from './pages/dashboard/Settings';
import StudentAssignments from './pages/dashboard/Assignments';
import StudentTestDetail from './pages/dashboard/TestDetail';
import StudentBatchVideo from './pages/dashboard/BatchVideo';
import StudentProjects from './pages/dashboard/Projects';
import StudentGroups from './pages/dashboard/Groups';
import StudentDownloads from './pages/dashboard/Downloads';
import StudentClasses from './pages/dashboard/Classes';
import StudentDoubts from './pages/dashboard/Doubts';
import StudentGrader from './pages/dashboard/Grader';
import AdminDashboard from './pages/admin/Dashboard';
import { useAuthStore } from './store';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ProtectedRoute = ({ children, role }: { children?: React.ReactNode, role?: 'admin' | 'student' | 'guest' }) => {
  const { user } = useAuthStore();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'admin' && user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  // Guest is technically a student role with restrictions, handled inside components
  return <>{children}</>;
};

const AppContent = () => {
  const [showIntro, setShowIntro] = useState(true);

  const handleAnimationComplete = () => {
    setShowIntro(false);
  };

  return (
    <>
      <AnimatePresence>
        {showIntro && <IntroAnimation onComplete={handleAnimationComplete} />}
      </AnimatePresence>

      {!showIntro && (
        <div className="min-h-screen flex flex-col font-sans opacity-0 animate-[fadeIn_0.5s_ease-out_forwards]">
          <CounsellorWidget />
          <ChatBot />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            
            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />

            {/* Student/Guest Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <StudentDashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<StudentDashboardHome />} />
              <Route path="settings" element={<StudentSettings />} />
              <Route path="assignments" element={<StudentAssignments />} />
              <Route path="assignments/:testId" element={<StudentTestDetail />} />
              <Route path="projects" element={<StudentProjects />} />
              <Route path="group" element={<StudentGroups />} />
              <Route path="downloads" element={<StudentDownloads />} />
              <Route path="batch/classes" element={<StudentClasses />} />
              <Route path="batch/:batchId" element={<StudentBatchVideo />} />
              <Route path="doubts" element={<StudentDoubts />} />
              <Route path="grader" element={<StudentGrader />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      )}
      <style>{`
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
};

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}
