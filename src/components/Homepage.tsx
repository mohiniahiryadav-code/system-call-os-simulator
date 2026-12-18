import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AppWindow,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  HardDrive,
  HelpCircle,
  Layers,
  Monitor,
  MonitorPlay,
  Play,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { TOPICS_DATA } from '../data/topicsData';
import { ProjectTeam } from './ProjectTeam';
import { TopicIcon } from './TopicIcon';

const HERO_NODES = [
  {
    id: 'apps',
    label: 'Applications',
    sub: 'Browser, Editor, Games',
    icon: AppWindow,
    color: 'from-cyan-500 to-blue-500',
    desc: 'User programs run here in User Mode. They request OS services via System Calls.',
  },
  {
    id: 'os',
    label: 'Operating System',
    sub: 'System Services & Shell',
    icon: Layers,
    color: 'from-blue-500 to-indigo-500',
    desc: 'Provides UI, File System, Networking, and manages resources across all apps.',
  },
  {
    id: 'kernel',
    label: 'Kernel',
    sub: 'Privileged Core',
    icon: Sparkles,
    color: 'from-purple-500 to-pink-500',
    desc: 'The heart of the OS! Runs in Kernel Mode and directly controls hardware.',
  },
  {
    id: 'cpu',
    label: 'Processor (CPU)',
    sub: 'Executes Instructions',
    icon: Cpu,
    color: 'from-amber-500 to-orange-500',
    desc: 'Switches rapidly between processes and flips between User & Kernel mode.',
  },
  {
    id: 'ram',
    label: 'Memory (RAM)',
    sub: 'Active Programs & Pages',
    icon: HardDrive,
    color: 'from-emerald-500 to-teal-500',
    desc: 'Holds the running Kernel, active processes, and page tables.',
  },
];

const WHY_CARDS = [
  {
    title: 'Watch',
    desc: 'Learn through short animated lessons.',
    icon: MonitorPlay,
    color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/30 text-blue-300',
    route: 'videos' as const,
  },
  {
    title: 'Explore',
    desc: 'Understand concepts through interactive diagrams.',
    icon: Compass,
    color: 'from-purple-500/20 to-pink-500/10 border-purple-500/30 text-purple-300',
    route: 'structures-simulator' as const,
  },
  {
    title: 'Simulate',
    desc: 'Experience how OS components actually work through educational simulations.',
    icon: Cpu,
    color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-300',
    route: 'boot-simulator' as const,
  },
  {
    title: 'Practice',
    desc: 'Test your understanding through quizzes and challenges.',
    icon: Wrench,
    color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-300',
    route: 'practice' as const,
  },
];

export const Homepage: React.FC = () => {
  const { navigate, progress } = useLearning();
  const [selectedHeroNode, setSelectedHeroNode] = useState(HERO_NODES[2]);

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section className="relative pt-10 sm:pt-14 pb-8 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-12 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Operating Systems Virtual Laboratory
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              Explore the World{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Inside Your Computer.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Understand Operating Systems through animations, interactive simulators, short lessons
              and practical learning experiences.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => navigate('topic-detail', 'booting-process')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5"
              >
                <Play className="w-4 h-4 fill-white" />
                Start Learning
              </button>
              <button
                onClick={() => navigate('simulators')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-slate-900/90 hover:bg-slate-800 text-blue-200 border border-blue-500/40 transition-all hover:-translate-y-0.5"
              >
                <Cpu className="w-4 h-4" />
                Explore Simulators
              </button>
              <button
                onClick={() => navigate('quiz')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-purple-500/15 hover:bg-purple-500/25 text-purple-200 border border-purple-500/35 transition-all hover:-translate-y-0.5"
              >
                <HelpCircle className="w-4 h-4" />
                Test Your Knowledge
              </button>
            </div>
          </motion.div>

          {/* Right Interactive Animated Computer Architecture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Live Computer Architecture (Click any component)
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  SYSTEM ACTIVE
                </span>
              </div>

              {/* Animated Communication Layers */}
              <div className="space-y-2.5 relative">
                {HERO_NODES.slice(0, 3).map((node, idx) => {
                  const Icon = node.icon;
                  const isSelected = selectedHeroNode.id === node.id;
                  return (
                    <React.Fragment key={node.id}>
                      <motion.button
                        whileHover={{ scale: 1.015 }}
                        onClick={() => setSelectedHeroNode(node)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-blue-500/20 border-blue-400/60 shadow-lg shadow-blue-500/10'
                            : 'bg-slate-900/75 border-slate-700/60 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-lg bg-gradient-to-br ${node.color} flex items-center justify-center text-white shrink-0`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-white">{node.label}</p>
                            <p className="text-[11px] text-slate-400">{node.sub}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {idx === 0 ? 'USER MODE' : idx === 1 ? 'OS LAYER' : 'KERNEL MODE'}
                        </span>
                      </motion.button>

                      {/* Animated data pulse connector */}
                      <div className="flex justify-center">
                        <div className="w-0.5 h-3.5 bg-gradient-to-b from-blue-400 to-purple-500 relative overflow-hidden">
                          <motion.div
                            animate={{ y: [-6, 14] }}
                            transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                            className="w-1.5 h-1.5 -left-0.5 rounded-full bg-cyan-300 absolute"
                          />
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}

                {/* Hardware row: CPU + RAM */}
                <div className="grid grid-cols-2 gap-3">
                  {HERO_NODES.slice(3).map((node) => {
                    const Icon = node.icon;
                    const isSelected = selectedHeroNode.id === node.id;
                    return (
                      <motion.button
                        key={node.id}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setSelectedHeroNode(node)}
                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-purple-500/20 border-purple-400/60 shadow-lg shadow-purple-500/10'
                            : 'bg-slate-900/75 border-slate-700/60 hover:border-slate-500'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${node.color} flex items-center justify-center text-white shrink-0`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">{node.label}</p>
                          <p className="text-[10px] text-slate-400 truncate">{node.sub}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Component Info Box */}
              <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-indigo-500/25">
                <p className="text-xs font-semibold text-blue-300">
                  {selectedHeroNode.label} — Role Inside Your Computer:
                </p>
                <p className="text-xs text-slate-300 mt-1">{selectedHeroNode.desc}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY LEARN WITH OS EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Why Learn With OS Explorer?
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Learn every Operating System concept independently by watching, exploring, simulating, and practicing.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -4 }}
                onClick={() => navigate(card.route)}
                className={`text-left p-5 rounded-2xl bg-gradient-to-br ${card.color} border backdrop-blur-sm transition-all group`}
              >
                <div className="w-11 h-11 rounded-xl bg-slate-950/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white flex items-center justify-between">
                  {card.title}
                  <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{card.desc}</p>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* TOPIC DASHBOARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Topic Dashboard
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Choose any Operating System module to start your interactive 7-step learning journey.
            </p>
          </div>
          <button
            onClick={() => navigate('boot-simulator')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 border border-blue-500/30 self-start sm:self-auto"
          >
            Featured: Boot Sequence Simulator
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOPICS_DATA.map((topic, idx) => {
            const isCompleted = progress.completedTopics.includes(topic.id);
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className="glass-panel rounded-2xl p-5 flex flex-col justify-between hover:border-blue-400/50 transition-all group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-white shadow-lg`}
                    >
                      <TopicIcon name={topic.icon} className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {isCompleted && (
                        <span className="text-emerald-400" title="Completed">
                          <CheckCircle2 className="w-4 h-4" />
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          topic.difficulty === 'Beginner'
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : topic.difficulty === 'Intermediate'
                            ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                            : 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                        }`}
                      >
                        {topic.difficulty}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed line-clamp-3">
                    {topic.shortDesc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => navigate('topic-detail', topic.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-blue-600 text-slate-200 hover:text-white transition-colors"
                  >
                    Explore
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {topic.simulatorRoute && (
                    <button
                      onClick={() => navigate(topic.simulatorRoute!)}
                      className="px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-500/20 hover:bg-indigo-500/35 text-indigo-300 border border-indigo-500/30 transition-colors"
                      title="Open Interactive Simulator"
                    >
                      Sim
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PROJECT TEAM */}
      <ProjectTeam />
    </div>
  );
};
