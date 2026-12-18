import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  Power,
  RotateCcw,
  Terminal,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { BootSimulator } from './BootSimulator';
import { StructuresSimulator } from './StructuresSimulator';
import { SystemCallSimulator } from './SystemCallSimulator';

export const PresentationMode: React.FC = () => {
  const { presentationTopic, setPresentationTopic, navigate } = useLearning();
  const [bootStage, setBootStage] = useState(1);

  return (
    <div className="min-h-screen theme-app-bg flex flex-col">
      {/* Minimal Presenter Header */}
      <div className="border-b border-indigo-500/25 theme-header px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Cpu className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-xs font-bold text-white tracking-wide">
              OS EXPLORER — PRESENTATION MODE
            </p>
            <p className="text-[11px] text-slate-400">
              Full-screen college demonstration view
            </p>
          </div>
        </div>

        {/* Flow Switcher: 1. Boot Sequence, 2. System Calls, 3. OS Structures */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setPresentationTopic('boot')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              presentationTopic === 'boot'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Power className="w-3.5 h-3.5" /> 1. Boot Sequence
          </button>
          <button
            onClick={() => setPresentationTopic('syscall')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              presentationTopic === 'syscall'
                ? 'bg-purple-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" /> 2. System Calls
          </button>
          <button
            onClick={() => setPresentationTopic('structures')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              presentationTopic === 'structures'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> 3. OS Structures
          </button>
        </div>

        <button
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 border border-rose-500/40"
        >
          <X className="w-4 h-4" /> Exit Presentation
        </button>
      </div>

      {/* Main Presenter Stage */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6">
        {presentationTopic === 'boot' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                Boot Sequence Demonstration — Stage {bootStage} of 6
              </h1>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setBootStage(1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restart
                </button>
                <button
                  disabled={bootStage <= 1}
                  onClick={() => setBootStage((s) => s - 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-white disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <button
                  disabled={bootStage >= 6}
                  onClick={() => setBootStage((s) => s + 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white disabled:opacity-40"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <BootSimulator
              presentationMode
              externalStage={bootStage}
              onStageChange={setBootStage}
            />
          </div>
        )}

        {presentationTopic === 'syscall' && (
          <div className="space-y-4">
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
              System Call & Mode Switching Demonstration
            </h1>
            <SystemCallSimulator presentationMode />
          </div>
        )}

        {presentationTopic === 'structures' && (
          <div className="space-y-4">
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
              Operating System Structures Demonstration
            </h1>
            <StructuresSimulator presentationMode />
          </div>
        )}
      </div>
    </div>
  );
};
