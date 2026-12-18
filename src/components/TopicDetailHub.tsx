import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  HelpCircle,
  Layers,
  MonitorPlay,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { TOPICS_DATA } from '../data/topicsData';
import { TopicIcon } from './TopicIcon';

const LEARNING_STEPS = [
  { step: 1, label: 'Introduce', icon: Sparkles },
  { step: 2, label: 'Watch', icon: MonitorPlay },
  { step: 3, label: 'Understand', icon: BookOpen },
  { step: 4, label: 'Interact', icon: Cpu },
  { step: 5, label: 'Experiment', icon: Wrench },
  { step: 6, label: 'Test', icon: HelpCircle },
  { step: 7, label: 'Revise', icon: CheckCircle2 },
];

export const TopicsCatalog: React.FC = () => {
  const { navigate, progress } = useLearning();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
          Curriculum • 8 Core OS Modules
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          Learn Operating Systems Step-by-Step
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Every topic follows our 7-step guided pattern: Introduce → Watch → Understand → Interact → Experiment → Test → Revise.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TOPICS_DATA.map((topic) => {
          const done = progress.completedTopics.includes(topic.id);
          return (
            <div
              key={topic.id}
              className="glass-panel rounded-2xl p-5 flex flex-col justify-between hover:border-blue-400/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-white`}
                  >
                    <TopicIcon name={topic.icon} className="w-5 h-5" />
                  </div>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <h2 className="font-display text-base font-bold text-white">{topic.title}</h2>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{topic.shortDesc}</p>
              </div>
              <button
                onClick={() => navigate('topic-detail', topic.id)}
                className="mt-4 w-full py-2 rounded-xl text-xs font-semibold bg-blue-600/25 hover:bg-blue-600 text-blue-200 hover:text-white border border-blue-500/30 transition-colors flex items-center justify-center gap-1.5"
              >
                Start 7-Step Flow <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const SimulatorsHub: React.FC = () => {
  const { navigate } = useLearning();
  const sims = [
    {
      id: 'boot-simulator' as const,
      title: '1. Animated Boot Sequence Simulator',
      desc: 'Press the power button and watch BIOS/UEFI POST, Bootloader, Kernel Init, System Services, Login Manager, and Desktop come alive.',
      badge: '6 Interactive Stages',
      color: 'from-blue-500 to-cyan-400',
    },
    {
      id: 'syscall-simulator' as const,
      title: '2. Interactive System Calls Simulator',
      desc: 'Trace User Mode ↔ Kernel Mode transitions for read(), open(), write(), fork(), pipe(), and ioctl() with live parameter inputs & event log.',
      badge: 'Mode Switching + Logs',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 'structures-simulator' as const,
      title: '3. OS Structures Explorer',
      desc: 'Click inside Monolithic, Layered, and Microkernel architectures and compare their performance, fault isolation, and hybrid designs.',
      badge: '3 Architectures',
      color: 'from-emerald-500 to-teal-400',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
          Virtual OS Laboratory
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          Interactive OS Simulators
        </h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {sims.map((sim) => (
          <div
            key={sim.id}
            className="glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-5 hover:border-blue-400/50 transition-all"
          >
            <div className="space-y-3">
              <span
                className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold text-white bg-gradient-to-r ${sim.color}`}
              >
                {sim.badge}
              </span>
              <h2 className="font-display text-xl font-bold text-white">{sim.title}</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{sim.desc}</p>
            </div>
            <button
              onClick={() => navigate(sim.id)}
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white flex items-center justify-center gap-2"
            >
              Launch Simulator <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TopicDetailHub: React.FC = () => {
  const {
    selectedTopicId,
    language,
    setLanguage,
    learningMode,
    navigate,
    markTopicCompleted,
    progress,
  } = useLearning();
  const [activeStep, setActiveStep] = useState(1);

  const topic = TOPICS_DATA.find((t) => t.id === selectedTopicId) || TOPICS_DATA[0];
  const isCompleted = progress.completedTopics.includes(topic.id);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-white shadow-lg`}
          >
            <TopicIcon name={topic.icon} className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-blue-400">{topic.difficulty}</span>
              <span className="text-xs text-slate-500">• ~{topic.estimatedMinutes} min</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {topic.title}
            </h1>
          </div>
        </div>

        <button
          onClick={() => markTopicCompleted(topic.id)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all self-start ${
            isCompleted
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
              : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-400'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Completed ✓' : 'Mark Topic Complete'}
        </button>
      </div>

      {/* 7-Step Learning Pattern Bar */}
      <div className="glass-panel rounded-2xl p-3">
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {LEARNING_STEPS.map((s) => {
            const Icon = s.icon;
            const active = activeStep === s.step;
            return (
              <button
                key={s.step}
                onClick={() => setActiveStep(s.step)}
                className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                  active
                    ? 'bg-gradient-to-br from-blue-600/35 to-purple-600/35 border-blue-400 text-white shadow'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[11px] font-semibold">
                  {s.step}. {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="glass-panel rounded-2xl p-6 space-y-5">
        {activeStep === 1 && (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Step 1 — Introduce (Real-Life Curiosity)
            </span>
            <h2 className="font-display text-xl font-bold text-white">
              {topic.step1Introduce.question}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              {topic.step1Introduce.scenario}
            </p>
          </div>
        )}

        {activeStep === 2 && (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Step 2 — Watch Animated Lesson
            </span>
            <p className="text-sm text-slate-300">
              Watch our short interactive animation on <strong>{topic.title}</strong> in the Watch
              & Understand studio.
            </p>
            <button
              onClick={() => navigate('videos')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
            >
              <MonitorPlay className="w-4 h-4" /> Open Animated Lesson Player
            </button>
          </div>
        )}

        {activeStep === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Step 3 — Understand ({learningMode.toUpperCase()} Mode)
              </span>
              <button
                onClick={() => setLanguage(language === 'en' ? 'hinglish' : 'en')}
                className="px-3 py-1 rounded-lg text-xs font-semibold bg-purple-500/20 text-purple-200 border border-purple-500/30"
              >
                Switch to {language === 'en' ? 'Hinglish' : 'English'}
              </button>
            </div>
            <p className="text-xs font-semibold text-blue-300">{topic.notes.definition}</p>
            <p className="text-sm text-slate-200 leading-relaxed">
              {language === 'hinglish' ? topic.notes.hinglish : topic.notes.simpleEnglish}
            </p>
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-100">
              <strong>Real-life Example: </strong>
              {language === 'hinglish'
                ? topic.notes.realLifeExample.hinglish
                : topic.notes.realLifeExample.en}
            </div>
          </div>
        )}

        {activeStep === 4 && (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Step 4 — Interact With the Simulator
            </span>
            <p className="text-sm text-slate-300">
              Experience <strong>{topic.title}</strong> hands-on by operating our interactive
              simulator.
            </p>
            <button
              onClick={() => navigate(topic.simulatorRoute || 'simulators')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            >
              <Cpu className="w-4 h-4" /> Launch Interactive Simulator
            </button>
          </div>
        )}

        {activeStep === 5 && (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Step 5 — Experiment in Try-It-Yourself Lab
            </span>
            <p className="text-sm text-slate-300">
              Practice drag-and-drop ordering, mode classification, and component matching.
            </p>
            <button
              onClick={() => navigate('practice')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              <Wrench className="w-4 h-4" /> Open Practice Lab
            </button>
          </div>
        )}

        {activeStep === 6 && (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-400">
              Step 6 — Test Your Understanding
            </span>
            <p className="text-sm text-slate-300">
              Take the topic quiz to earn XP and unlock the OS Champion badge.
            </p>
            <button
              onClick={() => navigate('quiz')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white"
            >
              <HelpCircle className="w-4 h-4" /> Start Quiz
            </button>
          </div>
        )}

        {activeStep === 7 && (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Step 7 — Revise (Quick Exam Points)
            </span>
            <ul className="space-y-2">
              {topic.notes.revisionSummary.map((item, i) => (
                <li key={i} className="text-sm font-mono text-cyan-200">
                  ✓ {item}
                </li>
              ))}
            </ul>
            <button
              onClick={() => navigate('notes')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              <Layers className="w-4 h-4" /> View Full Easy Notes & Exam Q&A
            </button>
          </div>
        )}

        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            disabled={activeStep <= 1}
            onClick={() => setActiveStep((s) => s - 1)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-300 disabled:opacity-40"
          >
            ← Previous Step
          </button>
          <button
            disabled={activeStep >= 7}
            onClick={() => setActiveStep((s) => s + 1)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40"
          >
            Next Step →
          </button>
        </div>
      </div>
    </div>
  );
};
