import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  BadgeId,
  BadgeInfo,
  Language,
  LearningMode,
  PageId,
  QuizResult,
  StudentProgress,
  ThemeId,
  ToastNotification,
} from '../types/os';

export const BADGES: Record<BadgeId, BadgeInfo> = {
  'boot-master': {
    id: 'boot-master',
    name: 'Boot Master',
    description: 'Completed the full 6-stage Boot Sequence Simulator.',
    icon: 'Power',
    xpBonus: 50,
    color: 'from-blue-500 to-cyan-400',
  },
  'kernel-explorer': {
    id: 'kernel-explorer',
    name: 'Kernel Explorer',
    description: 'Explored Kernel initialization and OS topics.',
    icon: 'Cpu',
    xpBonus: 50,
    color: 'from-purple-500 to-pink-500',
  },
  'syscall-expert': {
    id: 'syscall-expert',
    name: 'System Call Expert',
    description: 'Simulated User Mode to Kernel Mode system calls.',
    icon: 'Terminal',
    xpBonus: 60,
    color: 'from-emerald-500 to-teal-400',
  },
  'architecture-detective': {
    id: 'architecture-detective',
    name: 'Architecture Detective',
    description: 'Compared Monolithic, Layered, and Microkernel architectures.',
    icon: 'Layers',
    xpBonus: 60,
    color: 'from-amber-500 to-orange-500',
  },
  'os-champion': {
    id: 'os-champion',
    name: 'OS Champion',
    description: 'Scored 80%+ on an OS Explorer quiz or reached 300 XP.',
    icon: 'Trophy',
    xpBonus: 100,
    color: 'from-yellow-400 to-amber-500',
  },
};

const STORAGE_KEY = 'os_explorer_progress_v1';

const getTodayStr = () => new Date().toISOString().slice(0, 10);

const defaultProgress: StudentProgress = {
  xp: 25,
  streak: 1,
  lastVisitDate: getTodayStr(),
  completedTopics: [],
  visitedTopics: ['booting-process'],
  completedActivities: [],
  watchedVideos: [],
  badges: [],
  quizResults: [],
  dailyChallengeDone: false,
};

interface LearningContextValue {
  currentPage: PageId;
  selectedTopicId: string;
  learningMode: LearningMode;
  language: Language;
  theme: ThemeId;
  searchQuery: string;
  progress: StudentProgress;
  toasts: ToastNotification[];
  presentationTopic: 'boot' | 'syscall' | 'structures';
  navigate: (page: PageId, topicId?: string) => void;
  setLearningMode: (mode: LearningMode) => void;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: ThemeId) => void;
  setSearchQuery: (q: string) => void;
  setPresentationTopic: (topic: 'boot' | 'syscall' | 'structures') => void;
  awardXP: (amount: number, reason: string) => void;
  unlockBadge: (badgeId: BadgeId) => void;
  markTopicVisited: (topicId: string) => void;
  markTopicCompleted: (topicId: string) => void;
  markActivityCompleted: (activityId: string) => void;
  markVideoWatched: (videoId: string) => void;
  recordQuizResult: (result: QuizResult) => void;
  completeDailyChallenge: () => void;
  resetProgress: () => void;
  dismissToast: (id: string) => void;
}

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('booting-process');
  const [learningMode, setLearningMode] = useState<LearningMode>('visual');
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setThemeState] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem('os_explorer_theme_v2') as ThemeId | null;
      if (saved && ['sand', 'navy', 'cyberpunk', 'emerald'].includes(saved)) return saved;
    } catch {
      // Ignore storage errors
    }
    return 'sand';
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [presentationTopic, setPresentationTopic] = useState<'boot' | 'syscall' | 'structures'>('boot');
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('os_explorer_theme_v2', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeId) => {
    setThemeState(nextTheme);
  }, []);

  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StudentProgress = JSON.parse(saved);
        const today = getTodayStr();
        if (parsed.lastVisitDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          return {
            ...defaultProgress,
            ...parsed,
            streak: parsed.lastVisitDate === yesterday ? parsed.streak + 1 : 1,
            lastVisitDate: today,
            dailyChallengeDone: false,
          };
        }
        return { ...defaultProgress, ...parsed };
      }
    } catch {
      // Ignore malformed localStorage
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const addToast = useCallback((toast: Omit<ToastNotification, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const unlockBadge = useCallback(
    (badgeId: BadgeId) => {
      setProgress((prev) => {
        if (prev.badges.includes(badgeId)) return prev;
        const badge = BADGES[badgeId];
        addToast({
          title: `Badge Unlocked: ${badge.name}!`,
          subtitle: badge.description,
          xp: badge.xpBonus,
          type: 'badge',
        });
        return {
          ...prev,
          badges: [...prev.badges, badgeId],
          xp: prev.xp + badge.xpBonus,
        };
      });
    },
    [addToast]
  );

  const awardXP = useCallback(
    (amount: number, reason: string) => {
      setProgress((prev) => {
        const nextXP = prev.xp + amount;
        return { ...prev, xp: nextXP };
      });
      addToast({
        title: `+${amount} XP Earned`,
        subtitle: reason,
        xp: amount,
        type: 'xp',
      });
    },
    [addToast]
  );

  useEffect(() => {
    if (progress.xp >= 300 && !progress.badges.includes('os-champion')) {
      unlockBadge('os-champion');
    }
  }, [progress.xp, progress.badges, unlockBadge]);

  const markTopicVisited = useCallback((topicId: string) => {
    setProgress((prev) => {
      if (prev.visitedTopics.includes(topicId)) return prev;
      return {
        ...prev,
        visitedTopics: [topicId, ...prev.visitedTopics].slice(0, 8),
      };
    });
  }, []);

  const markTopicCompleted = useCallback(
    (topicId: string) => {
      setProgress((prev) => {
        if (prev.completedTopics.includes(topicId)) return prev;
        addToast({
          title: 'Topic Completed!',
          subtitle: 'You earned +35 XP for mastering this concept.',
          xp: 35,
          type: 'xp',
        });
        return {
          ...prev,
          completedTopics: [...prev.completedTopics, topicId],
          xp: prev.xp + 35,
        };
      });
    },
    [addToast]
  );

  const markActivityCompleted = useCallback(
    (activityId: string) => {
      setProgress((prev) => {
        if (prev.completedActivities.includes(activityId)) return prev;
        addToast({
          title: 'Lab Activity Completed!',
          subtitle: '+30 XP added to your profile.',
          xp: 30,
          type: 'xp',
        });
        return {
          ...prev,
          completedActivities: [...prev.completedActivities, activityId],
          xp: prev.xp + 30,
        };
      });
    },
    [addToast]
  );

  const markVideoWatched = useCallback(
    (videoId: string) => {
      setProgress((prev) => {
        if (prev.watchedVideos.includes(videoId)) return prev;
        return {
          ...prev,
          watchedVideos: [...prev.watchedVideos, videoId],
          xp: prev.xp + 15,
        };
      });
    },
    []
  );

  const recordQuizResult = useCallback(
    (result: QuizResult) => {
      const earnedXP = Math.max(10, result.score * 15);
      setProgress((prev) => ({
        ...prev,
        quizResults: [result, ...prev.quizResults].slice(0, 20),
        xp: prev.xp + earnedXP,
      }));
      addToast({
        title: `Quiz Complete: ${result.percentage}%`,
        subtitle: `Scored ${result.score}/${result.total} (+${earnedXP} XP)`,
        xp: earnedXP,
        type: 'xp',
      });
      if (result.percentage >= 80) {
        unlockBadge('os-champion');
      }
    },
    [addToast, unlockBadge]
  );

  const completeDailyChallenge = useCallback(() => {
    setProgress((prev) => {
      if (prev.dailyChallengeDone) return prev;
      addToast({
        title: 'Daily Challenge Complete!',
        subtitle: '+50 Bonus XP & Streak Maintained!',
        xp: 50,
        type: 'badge',
      });
      return {
        ...prev,
        dailyChallengeDone: true,
        xp: prev.xp + 50,
      };
    });
  }, [addToast]);

  const navigate = useCallback(
    (page: PageId, topicId?: string) => {
      setCurrentPage(page);
      if (topicId) {
        setSelectedTopicId(topicId);
        markTopicVisited(topicId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [markTopicVisited]
  );

  const resetProgress = useCallback(() => {
    setProgress({ ...defaultProgress, lastVisitDate: getTodayStr() });
    localStorage.removeItem(STORAGE_KEY);
    addToast({
      title: 'Progress Reset',
      subtitle: 'Fresh learning journey started.',
      type: 'info',
    });
  }, [addToast]);

  return (
    <LearningContext.Provider
      value={{
        currentPage,
        selectedTopicId,
        learningMode,
        language,
        theme,
        searchQuery,
        progress,
        toasts,
        presentationTopic,
        navigate,
        setLearningMode,
        setLanguage,
        setTheme,
        setSearchQuery,
        setPresentationTopic,
        awardXP,
        unlockBadge,
        markTopicVisited,
        markTopicCompleted,
        markActivityCompleted,
        markVideoWatched,
        recordQuizResult,
        completeDailyChallenge,
        resetProgress,
        dismissToast,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export const useLearning = () => {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider');
  return ctx;
};
