import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  MonitorPlay,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ANIMATED_LESSONS, type AnimatedLesson } from '../data/quizzesAndPracticeData';

export const WatchAndUnderstand: React.FC = () => {
  const { navigate, progress, markVideoWatched } = useLearning();
  const [selectedLesson, setSelectedLesson] = useState<AnimatedLesson>(ANIMATED_LESSONS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    setIsPlaying(false);
    setSceneIdx(0);
  }, [selectedLesson]);

  useEffect(() => {
    if (!isPlaying) return;
    if (sceneIdx >= selectedLesson.scenes.length - 1) {
      markVideoWatched(selectedLesson.id);
      const endTimer = setTimeout(() => setIsPlaying(false), 2600);
      return () => clearTimeout(endTimer);
    }
    const timer = setTimeout(() => {
      setSceneIdx((prev) => prev + 1);
    }, 2600);
    return () => clearTimeout(timer);
  }, [isPlaying, sceneIdx, selectedLesson, markVideoWatched]);

  const handleReplay = () => {
    setSceneIdx(0);
    setIsPlaying(true);
  };

  const currentScene = selectedLesson.scenes[sceneIdx];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
          Module 4 • Watch & Understand
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          Short Animated OS Lessons (30–50 Seconds)
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          100% interactive SVG & motion-powered lessons built right into OS Explorer — instant playback, zero broken links.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Animated Player */}
        <div className="lg:col-span-8 glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MonitorPlay className="w-5 h-5 text-blue-400" />
              <h2 className="font-display text-lg font-bold text-white">{selectedLesson.title}</h2>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {selectedLesson.durationSec}s Animated Lesson
            </span>
          </div>

          {/* Animated Stage */}
          <div className="rounded-2xl bg-[#040715] border border-indigo-500/30 p-6 min-h-[270px] flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-blue-300">
              <span>SCENE {sceneIdx + 1} / {selectedLesson.scenes.length}</span>
              <span>{currentScene.timeLabel}</span>
            </div>

            {/* Dynamic Visual Animation per scene */}
            <div className="my-6 flex flex-wrap items-center justify-center gap-4">
              {selectedLesson.scenes.map((sc, i) => {
                const active = i === sceneIdx;
                return (
                  <motion.div
                    key={sc.highlight}
                    animate={{
                      scale: active ? 1.1 : 0.94,
                      opacity: active ? 1 : 0.45,
                    }}
                    className={`px-4 py-3 rounded-xl border text-center min-w-[120px] transition-colors ${
                      active
                        ? 'bg-gradient-to-br from-blue-600/35 to-purple-600/35 border-blue-400 text-white shadow-[0_0_25px_rgba(59,130,246,0.35)]'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400'
                    }`}
                  >
                    <Sparkles className={`w-4 h-4 mx-auto mb-1 ${active ? 'text-cyan-300' : 'text-slate-600'}`} />
                    <p className="text-xs font-bold">{sc.highlight}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Narration Subtitle */}
            <motion.div
              key={currentScene.caption}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center"
            >
              <p className="text-xs sm:text-sm font-medium text-slate-100">
                {currentScene.caption}
              </p>
            </motion.div>
          </div>

          {/* Timeline & Player Controls */}
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-2">
              {selectedLesson.scenes.map((sc, idx) => (
                <button
                  key={sc.timeLabel}
                  onClick={() => setSceneIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx <= sceneIdx ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-slate-800'
                  }`}
                  title={sc.highlight}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? 'Pause' : 'Play Lesson'}
                </button>
                <button
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Replay
                </button>
              </div>

              <button
                onClick={() => navigate('topic-detail', selectedLesson.relatedTopicId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 border border-purple-500/35"
              >
                Explore Related Topic
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Explanation & Key Takeaway */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <p className="text-xs font-bold text-blue-300 mb-1">Short Explanation</p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedLesson.shortExplanation}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
              <p className="text-xs font-bold text-emerald-300 mb-1">Key Takeaway</p>
              <p className="text-xs text-slate-200 leading-relaxed">
                {selectedLesson.keyTakeaway}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Playlist of 9 Animated Lessons */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 px-1">
            Lesson Playlist ({ANIMATED_LESSONS.length})
          </h3>
          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {ANIMATED_LESSONS.map((lesson, idx) => {
              const watched = progress.watchedVideos.includes(lesson.id);
              const active = selectedLesson.id === lesson.id;
              return (
                <button
                  key={lesson.id}
                  onClick={() => setSelectedLesson(lesson)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-start justify-between gap-2 ${
                    active
                      ? 'bg-blue-600/25 border-blue-400 text-white'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold">
                      {idx + 1}. {lesson.title}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{lesson.durationSec}s animation</p>
                  </div>
                  {watched && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
