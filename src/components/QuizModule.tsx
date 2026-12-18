import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { QUIZ_QUESTIONS } from '../data/quizzesAndPracticeData';
import { TOPICS_DATA } from '../data/topicsData';
import type { Difficulty } from '../types/os';

export const QuizModule: React.FC = () => {
  const { recordQuizResult, completeDailyChallenge, progress } = useLearning();

  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'All'>('All');
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    const filtered = QUIZ_QUESTIONS.filter((q) => {
      const topicOk = topicFilter === 'all' || q.topicId === topicFilter;
      const diffOk = diffFilter === 'All' || q.difficulty === diffFilter;
      return topicOk && diffOk;
    });
    return filtered.length > 0 ? filtered : QUIZ_QUESTIONS.slice(0, 5);
  }, [topicFilter, diffFilter]);

  const currentQ = questions[qIndex] || questions[0];

  const handleRestart = (newTopic = topicFilter, newDiff = diffFilter) => {
    setTopicFilter(newTopic);
    setDiffFilter(newDiff);
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  const handleAnswer = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (qIndex + 1 >= questions.length) {
      const pct = Math.round((score / questions.length) * 100);
      setFinished(true);
      recordQuizResult({
        topicId: topicFilter,
        score,
        total: questions.length,
        percentage: pct,
        date: new Date().toLocaleDateString(),
      });
      if (!progress.dailyChallengeDone) {
        completeDailyChallenge();
      }
    } else {
      setQIndex((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
          Module 6 • Interactive Quiz & Self-Assessment
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          Test Your Operating System Knowledge
        </h1>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={topicFilter}
            onChange={(e) => handleRestart(e.target.value, diffFilter)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-blue-400"
          >
            <option value="all">All OS Topics ({QUIZ_QUESTIONS.length} Qs)</option>
            {TOPICS_DATA.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((d) => (
              <button
                key={d}
                onClick={() => handleRestart(topicFilter, d)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  diffFilter === d ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <span className="text-xs font-mono text-blue-300">
          Score: {score} / {questions.length}
        </span>
      </div>

      {!finished ? (
        <div className="glass-panel rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-300 font-bold uppercase">
                {currentQ.format}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-300 font-semibold">
                {currentQ.difficulty}
              </span>
            </div>
            <span className="font-mono text-slate-400">
              Question {qIndex + 1} of {questions.length}
            </span>
          </div>

          <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
            {currentQ.question}
          </h2>

          {currentQ.diagramHint && (
            <div className="p-3.5 rounded-xl bg-slate-950 border border-indigo-500/30 font-mono text-xs text-cyan-300 text-center">
              {currentQ.diagramHint}
            </div>
          )}

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrect = idx === currentQ.correctIndex;
              const showFeedback = selectedOpt !== null;

              let btnClass =
                'bg-slate-900/80 border-slate-700/80 text-slate-200 hover:border-blue-400';
              if (showFeedback) {
                if (isCorrect) {
                  btnClass = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                } else if (isSelected) {
                  btnClass = 'bg-rose-500/20 border-rose-400 text-rose-100';
                } else {
                  btnClass = 'bg-slate-900/40 border-slate-800 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={showFeedback}
                  onClick={() => handleAnswer(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-3 transition-all ${btnClass}`}
                >
                  <span>{opt}</span>
                  {showFeedback && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {showFeedback && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div
              className={`p-4 rounded-xl border space-y-2 ${
                selectedOpt === currentQ.correctIndex
                  ? 'bg-emerald-500/10 border-emerald-500/35'
                  : 'bg-rose-500/10 border-rose-500/35'
              }`}
            >
              <p className="text-xs font-bold text-white flex items-center gap-1.5">
                {selectedOpt === currentQ.correctIndex ? (
                  <>
                    <Sparkles className="w-4 h-4 text-emerald-400" /> Correct!
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-4 h-4 text-rose-400" /> Incorrect — Correct Answer:{' '}
                    {currentQ.options[currentQ.correctIndex]}
                  </>
                )}
              </p>
              <p className="text-xs text-slate-200 leading-relaxed">{currentQ.explanation}</p>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
                >
                  {qIndex + 1 >= questions.length ? 'Finish Quiz' : 'Next Question →'}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="glass-panel rounded-2xl p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto shadow-xl">
            <Award className="w-9 h-9 text-white" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Quiz Summary</h2>
            <p className="text-sm text-slate-300 mt-1">
              You scored <strong className="text-blue-300">{score}</strong> out of{' '}
              <strong>{questions.length}</strong> ({percentage}%)
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
              <p className="text-lg font-bold text-emerald-300">{score}</p>
              <p className="text-[11px] text-slate-300">Correct</p>
            </div>
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30">
              <p className="text-lg font-bold text-rose-300">{questions.length - score}</p>
              <p className="text-[11px] text-slate-300">Incorrect</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-500/30">
              <p className="text-lg font-bold text-blue-300">{percentage}%</p>
              <p className="text-[11px] text-slate-300">Accuracy</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 max-w-lg mx-auto text-xs text-slate-300">
            <strong className="text-white block mb-1">Suggestion for Improvement:</strong>
            {percentage >= 80
              ? 'Excellent mastery! Try Advanced questions or explore the System Call & OS Structure simulators.'
              : percentage >= 50
              ? 'Good progress! Review the Easy Notes & Hinglish summaries for missed topics, then retry.'
              : 'Start with Beginner Mode in the Boot Sequence Simulator and Watch & Understand lessons before retrying.'}
          </div>

          <button
            onClick={() => handleRestart()}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          >
            <RotateCcw className="w-4 h-4" /> Retry Quiz
          </button>
        </div>
      )}
    </div>
  );
};
