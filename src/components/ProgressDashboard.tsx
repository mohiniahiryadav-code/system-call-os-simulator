import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  RotateCcw,
  Trophy,
  Zap,
} from 'lucide-react';
import { BADGES, useLearning } from '../context/LearningContext';
import { TOPICS_DATA } from '../data/topicsData';
import type { BadgeId } from '../types/os';
import { TopicIcon } from './TopicIcon';

export const ProgressDashboard: React.FC = () => {
  const { progress, navigate, resetProgress } = useLearning();

  const totalTopics = TOPICS_DATA.length;
  const completedCount = progress.completedTopics.length;
  const pct = Math.round((completedCount / totalTopics) * 100);

  const recommendedTopic =
    TOPICS_DATA.find((t) => !progress.completedTopics.includes(t.id)) || TOPICS_DATA[0];

  const level = Math.floor(progress.xp / 100) + 1;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Student Learning Dashboard
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            My Progress & Achievements
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Saved automatically in your browser (no login or personal details required).
          </p>
        </div>
        <button
          onClick={resetProgress}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-300 hover:text-rose-300 hover:border-rose-500/40 self-start"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Progress
        </button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Topics Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="font-display text-2xl font-extrabold text-white mt-2">
            {completedCount} / {totalTopics}
          </p>
          <div className="w-full h-2 bg-slate-900 rounded-full mt-3 overflow-hidden">
            <div
              style={{ width: `${pct}%` }}
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400"
            />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total XP & Level</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <p className="font-display text-2xl font-extrabold text-amber-300 mt-2">
            {progress.xp} XP
          </p>
          <p className="text-xs text-slate-400 mt-1">Level {level} OS Explorer</p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Learning Streak</span>
            <Flame className="w-4 h-4 text-orange-400" />
          </div>
          <p className="font-display text-2xl font-extrabold text-orange-300 mt-2">
            {progress.streak} Day{progress.streak > 1 ? 's' : ''}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Daily Challenge: {progress.dailyChallengeDone ? 'Done ✓' : 'Pending'}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Badges Earned</span>
            <Trophy className="w-4 h-4 text-purple-400" />
          </div>
          <p className="font-display text-2xl font-extrabold text-purple-300 mt-2">
            {progress.badges.length} / {Object.keys(BADGES).length}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Quizzes Taken: {progress.quizResults.length}
          </p>
        </div>
      </div>

      {/* Recommended Next Topic */}
      <div className="glass-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-blue-500/35">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${recommendedTopic.color} flex items-center justify-center text-white`}
          >
            <TopicIcon name={recommendedTopic.icon} className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
              Recommended Next Topic
            </span>
            <h2 className="font-display text-lg font-bold text-white">{recommendedTopic.title}</h2>
            <p className="text-xs text-slate-400">{recommendedTopic.shortDesc}</p>
          </div>
        </div>
        <button
          onClick={() => navigate('topic-detail', recommendedTopic.id)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shrink-0 self-start sm:self-auto"
        >
          Continue Learning <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          Learning Badges
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {(Object.keys(BADGES) as BadgeId[]).map((id) => {
            const b = BADGES[id];
            const earned = progress.badges.includes(id);
            return (
              <div
                key={id}
                className={`p-4 rounded-2xl border transition-all ${
                  earned
                    ? 'glass-panel border-amber-400/50 shadow-lg'
                    : 'bg-slate-900/40 border-slate-800/80 opacity-55'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${b.color} flex items-center justify-center text-white mb-3`}
                >
                  <TopicIcon name={b.icon} className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-white">{b.name}</p>
                <p className="text-[11px] text-slate-400 mt-1">{b.description}</p>
                <p className="text-[10px] font-mono text-amber-300 mt-2">
                  {earned ? 'UNLOCKED ✓' : `Reward: +${b.xpBonus} XP`}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recently Visited & Quiz History */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-400" />
            Recently Visited Topics
          </h3>
          <div className="space-y-2">
            {progress.visitedTopics.map((tid) => {
              const t = TOPICS_DATA.find((item) => item.id === tid);
              if (!t) return null;
              return (
                <button
                  key={tid}
                  onClick={() => navigate('topic-detail', tid)}
                  className="w-full text-left p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-blue-400/50 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold text-white">{t.title}</span>
                  <span className="text-blue-300">Open →</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-purple-400" />
            Recent Quiz Scores
          </h3>
          {progress.quizResults.length === 0 ? (
            <p className="text-xs text-slate-400">
              No quizzes completed yet. Take a quiz to see your score history!
            </p>
          ) : (
            <div className="space-y-2">
              {progress.quizResults.slice(0, 5).map((r, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <span className="text-slate-200 font-medium capitalize">
                    {r.topicId === 'all' ? 'Mixed OS Quiz' : r.topicId.replace('-', ' ')}
                  </span>
                  <span className="font-mono font-bold text-emerald-300">
                    {r.score}/{r.total} ({r.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
