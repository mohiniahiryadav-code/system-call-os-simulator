export type PageId =
  | 'home'
  | 'topics'
  | 'topic-detail'
  | 'simulators'
  | 'boot-simulator'
  | 'syscall-simulator'
  | 'structures-simulator'
  | 'videos'
  | 'notes'
  | 'practice'
  | 'quiz'
  | 'progress'
  | 'presentation';

export type LearningMode = 'beginner' | 'visual' | 'exam';
export type Language = 'en' | 'hinglish';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ThemeId = 'sand' | 'navy' | 'cyberpunk' | 'emerald';

export type BadgeId =
  | 'boot-master'
  | 'kernel-explorer'
  | 'syscall-expert'
  | 'architecture-detective'
  | 'os-champion';

export interface BadgeInfo {
  id: BadgeId;
  name: string;
  description: string;
  icon: string;
  xpBonus: number;
  color: string;
}

export interface TopicData {
  id: string;
  title: string;
  shortDesc: string;
  difficulty: Difficulty;
  icon: string;
  color: string;
  simulatorRoute?: PageId;
  estimatedMinutes: number;
  // 7-step learning pattern
  step1Introduce: {
    question: string;
    scenario: string;
  };
  step2WatchId: string;
  notes: {
    definition: string;
    simpleEnglish: string;
    hinglish: string;
    realLifeExample: {
      en: string;
      hinglish: string;
    };
    importantPoints: string[];
    advantages: string[];
    disadvantages: string[];
    revisionSummary: string[];
    examQuestions: { q: string; a: string }[];
  };
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  difficulty: Difficulty;
  format: 'mcq' | 'tf' | 'diagram' | 'match' | 'sequence';
  question: string;
  diagramHint?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  topicId: string;
  score: number;
  total: number;
  percentage: number;
  date: string;
}

export interface ToastNotification {
  id: string;
  title: string;
  subtitle: string;
  xp?: number;
  type: 'xp' | 'badge' | 'info';
}

export interface StudentProgress {
  xp: number;
  streak: number;
  lastVisitDate: string;
  completedTopics: string[];
  visitedTopics: string[];
  completedActivities: string[];
  watchedVideos: string[];
  badges: BadgeId[];
  quizResults: QuizResult[];
  dailyChallengeDone: boolean;
}
