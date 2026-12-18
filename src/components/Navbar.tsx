import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Cpu,
  Flame,
  GraduationCap,
  HelpCircle,
  Home,
  Layers,
  Menu,
  MonitorPlay,
  Palette,
  Presentation,
  Search,
  Sparkles,
  Trophy,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { TOPICS_DATA } from '../data/topicsData';
import type { LearningMode, PageId, ThemeId } from '../types/os';

const NAV_ITEMS: { id: PageId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'topics', label: 'Learn Topics', icon: Layers },
  { id: 'simulators', label: 'Simulators', icon: Cpu },
  { id: 'videos', label: 'Watch Videos', icon: MonitorPlay },
  { id: 'notes', label: 'Easy Notes', icon: BookOpen },
  { id: 'practice', label: 'Practice', icon: Wrench },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'progress', label: 'My Progress', icon: Trophy },
];

const MODE_LABELS: { id: LearningMode; label: string }[] = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'visual', label: 'Visual' },
  { id: 'exam', label: 'Exam' },
];

const THEME_OPTIONS: { id: ThemeId; label: string; dot: string }[] = [
  { id: 'sand', label: 'Warm Sand', dot: 'bg-[#e6c649]' },
  { id: 'navy', label: 'Dark Navy', dot: 'bg-blue-500' },
  { id: 'cyberpunk', label: 'Cyberpunk', dot: 'bg-pink-500' },
  { id: 'emerald', label: 'Emerald', dot: 'bg-emerald-500' },
];

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigate,
    learningMode,
    setLearningMode,
    language,
    setLanguage,
    theme,
    setTheme,
    searchQuery,
    setSearchQuery,
    progress,
  } = useLearning();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOPICS_DATA.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.notes.definition.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  if (currentPage === 'presentation') return null;

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-500/20 theme-header backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Row: Brand, Search, Mode/Lang/Presentation, XP */}
        <div className="flex items-center justify-between h-16 gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 group text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-base sm:text-lg tracking-tight bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                  OS EXPLORER
                </span>
                <p className="text-[10px] text-slate-400 hidden sm:block leading-none">
                  Interactive OS Lab
                </p>
              </div>
            </button>

            {currentPage !== 'home' && (
              <button
                onClick={() => navigate('home')}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700/80 text-slate-300 border border-slate-700/60 transition-colors"
                title="Back to Dashboard"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Dashboard
              </button>
            )}
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-xs hidden md:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search OS concepts (e.g. Kernel, Boot)..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-900/90 border border-slate-700/70 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500/70"
            />
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-xl bg-[#0c132d] border border-indigo-500/30 shadow-2xl overflow-hidden z-50">
                {searchResults.map((topic) => (
                  <button
                    key={topic.id}
                    onMouseDown={() => {
                      navigate('topic-detail', topic.id);
                      setSearchQuery('');
                    }}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-blue-500/15 border-b border-slate-800/80 last:border-0 transition-colors"
                  >
                    <p className="text-xs font-semibold text-white">{topic.title}</p>
                    <p className="text-[11px] text-slate-400 truncate">{topic.shortDesc}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Controls: Learning Mode, Language, Presentation, Gamification */}
          <div className="flex items-center gap-2">
            {/* Learning Mode Switcher */}
            <div className="hidden lg:flex items-center bg-slate-900/90 p-0.5 rounded-lg border border-slate-700/60">
              {MODE_LABELS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setLearningMode(m.id)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-all ${
                    learningMode === m.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'hinglish' : 'en')}
              className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-purple-500/30 bg-purple-500/10 text-purple-200 hover:bg-purple-500/20 transition-colors flex items-center gap-1"
              title="Switch between English and Hinglish explanations"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              {language === 'en' ? 'EN' : 'Hinglish'}
            </button>

            {/* Theme Switcher */}
            <div className="relative">
              <button
                onClick={() => setThemeMenuOpen((o) => !o)}
                onBlur={() => setTimeout(() => setThemeMenuOpen(false), 180)}
                className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-slate-700/70 bg-slate-900/90 text-slate-200 hover:border-blue-400/60 transition-colors flex items-center gap-1.5"
                title="Switch Color Theme"
              >
                <Palette className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {THEME_OPTIONS.find((t) => t.id === theme)?.label ?? 'Theme'}
                </span>
              </button>
              {themeMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden z-50 p-1">
                  {THEME_OPTIONS.map((t) => (
                    <button
                      key={t.id}
                      onMouseDown={() => {
                        setTheme(t.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2 transition-colors ${
                        theme === t.id
                          ? 'bg-blue-600/25 text-white font-semibold'
                          : 'text-slate-300 hover:bg-slate-800/70'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${t.dot}`} />
                      {t.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Presentation Mode */}
            <button
              onClick={() => navigate('presentation')}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-gradient-to-r from-indigo-600/80 to-blue-600/80 hover:from-indigo-500 hover:to-blue-500 text-white border border-blue-400/30 transition-all"
              title="Open Full-Screen Presentation Mode for College Demo"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Present</span>
            </button>

            {/* XP & Streak */}
            <button
              onClick={() => navigate('progress')}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/70 hover:border-blue-500/50 transition-colors"
              title="View your XP and badges"
            >
              <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                <Zap className="w-3.5 h-3.5 fill-amber-400" />
                {progress.xp}
              </span>
              <span className="hidden sm:flex items-center gap-1 text-xs font-semibold text-orange-400 border-l border-slate-700 pl-2">
                <Flame className="w-3.5 h-3.5 fill-orange-400" />
                {progress.streak}d
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-800/80 text-slate-200"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 pb-2.5 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              currentPage === item.id ||
              (item.id === 'simulators' &&
                ['boot-simulator', 'syscall-simulator', 'structures-simulator'].includes(currentPage)) ||
              (item.id === 'topics' && currentPage === 'topic-detail');
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  active
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
          <div className="ml-auto flex items-center gap-1.5 text-[11px] text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Mode:</span>
            <span className="text-blue-300 font-semibold capitalize">{learningMode}</span>
          </div>
        </nav>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#070b1d] px-4 py-3 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                    active
                      ? 'bg-blue-600/25 text-blue-200 border border-blue-500/40'
                      : 'bg-slate-900/80 text-slate-300 border border-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-1">
              {MODE_LABELS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setLearningMode(m.id)}
                  className={`px-2.5 py-1 text-[11px] rounded-md ${
                    learningMode === m.id ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                navigate('presentation');
                setMobileOpen(false);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white flex items-center gap-1"
            >
              <Presentation className="w-3.5 h-3.5" />
              Present
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
