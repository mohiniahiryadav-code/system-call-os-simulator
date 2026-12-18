import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSimulator } from './components/BootSimulator';
import { EasyNotes } from './components/EasyNotes';
import { Homepage } from './components/Homepage';
import { Navbar } from './components/Navbar';
import { PracticeLab } from './components/PracticeLab';
import { PresentationMode } from './components/PresentationMode';
import { ProgressDashboard } from './components/ProgressDashboard';
import { QuizModule } from './components/QuizModule';
import { StructuresSimulator } from './components/StructuresSimulator';
import { SystemCallSimulator } from './components/SystemCallSimulator';
import { ToastContainer } from './components/ToastContainer';
import {
  SimulatorsHub,
  TopicDetailHub,
  TopicsCatalog,
} from './components/TopicDetailHub';
import { WatchAndUnderstand } from './components/WatchAndUnderstand';
import { LearningProvider, useLearning } from './context/LearningContext';

const AppShell: React.FC = () => {
  const { currentPage } = useLearning();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Homepage />;
      case 'topics':
        return <TopicsCatalog />;
      case 'topic-detail':
        return <TopicDetailHub />;
      case 'simulators':
        return <SimulatorsHub />;
      case 'boot-simulator':
        return <BootSimulator />;
      case 'syscall-simulator':
        return <SystemCallSimulator />;
      case 'structures-simulator':
        return <StructuresSimulator />;
      case 'videos':
        return <WatchAndUnderstand />;
      case 'notes':
        return <EasyNotes />;
      case 'practice':
        return <PracticeLab />;
      case 'quiz':
        return <QuizModule />;
      case 'progress':
        return <ProgressDashboard />;
      case 'presentation':
        return <PresentationMode />;
      default:
        return <Homepage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col theme-app-bg bg-grid-pattern">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      {currentPage !== 'presentation' && (
        <footer className="border-t border-indigo-500/15 theme-footer py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p className="font-semibold text-slate-300">
              OS EXPLORER – Explore, Understand & Experience Operating Systems
            </p>
            <p>Interactive Academic OS Learning Platform • Built for Self-Paced Mastery</p>
          </div>
        </footer>
      )}
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <LearningProvider>
      <AppShell />
    </LearningProvider>
  );
}

export default App;
