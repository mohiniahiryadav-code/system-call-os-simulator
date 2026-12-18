import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AppWindow,
  ArrowDown,
  Cpu,
  HardDrive,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Shield,
  StepForward,
  Terminal,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { SIMULATED_SYSCALLS, SYSCALL_CATEGORIES } from '../data/simulatorsData';

interface LogEntry {
  time: string;
  mode: 'USER' | 'KERNEL';
  text: string;
}

const ARCH_INFO = {
  app: {
    title: 'User Application',
    desc: 'Runs in restricted User Mode (Mode Bit = 1). Cannot access disk, RAM, or CPU privileges directly.',
  },
  interface: {
    title: 'System Call Interface',
    desc: 'The gateway between user programs and the kernel. Validates the call number in the System Call Table and executes a software trap.',
  },
  kernel: {
    title: 'OS Kernel',
    desc: 'Runs in privileged Kernel Mode (Mode Bit = 0). Checks permissions, manages buffers, and coordinates hardware safely.',
  },
  hardware: {
    title: 'Hardware / System Resources',
    desc: 'Physical CPU, RAM, Disk drives, and I/O controllers accessed exclusively through Kernel device drivers.',
  },
};

export const SystemCallSimulator: React.FC<{ presentationMode?: boolean }> = ({
  presentationMode = false,
}) => {
  const { unlockBadge, markTopicCompleted } = useLearning();

  const [selectedCallId, setSelectedCallId] = useState(SIMULATED_SYSCALLS[0].id);
  const selectedCall = SIMULATED_SYSCALLS.find((c) => c.id === selectedCallId) || SIMULATED_SYSCALLS[0];

  const [params, setParams] = useState<Record<string, string>>(selectedCall.defaultParams);
  const [currentStep, setCurrentStep] = useState(0); // 0 = Ready, 1..7 = active step
  const [isRunning, setIsRunning] = useState(false);
  const [resultText, setResultText] = useState('Ready — click Run or Step to simulate');
  const [eventLog, setEventLog] = useState<LogEntry[]>([]);
  const [inspectedNode, setInspectedNode] = useState<'app' | 'interface' | 'kernel' | 'hardware'>('interface');

  const handleSelectCall = (id: string) => {
    const found = SIMULATED_SYSCALLS.find((c) => c.id === id);
    if (!found) return;
    setSelectedCallId(id);
    setParams({ ...found.defaultParams });
    setCurrentStep(0);
    setIsRunning(false);
    setResultText('Ready — click Run or Step to simulate');
    setEventLog([]);
  };

  const advanceStep = (nextStep: number) => {
    if (nextStep > selectedCall.steps.length) {
      setIsRunning(false);
      return;
    }
    const stepObj = selectedCall.steps[nextStep - 1];
    setCurrentStep(nextStep);
    setInspectedNode(stepObj.activeNode);
    const now = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setEventLog((prev) => [
      { time: now, mode: stepObj.mode, text: `Step ${stepObj.step}: ${stepObj.title} — ${stepObj.detail}` },
      ...prev,
    ]);
    if (nextStep === selectedCall.steps.length) {
      setResultText(selectedCall.simulatedReturn(params));
      setIsRunning(false);
      unlockBadge('syscall-expert');
      markTopicCompleted('system-calls');
    }
  };

  useEffect(() => {
    if (!isRunning) return;
    if (currentStep >= selectedCall.steps.length) {
      setIsRunning(false);
      return;
    }
    const timer = setTimeout(() => {
      advanceStep(currentStep + 1);
    }, 1050);
    return () => clearTimeout(timer);
  });

  const handleReset = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setResultText('Ready — click Run or Step to simulate');
    setEventLog([]);
  };

  const activeStepObj = currentStep > 0 ? selectedCall.steps[currentStep - 1] : null;
  const activeMode = activeStepObj?.mode ?? 'USER';

  return (
    <div className={presentationMode ? 'space-y-4' : 'max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8'}>
      {!presentationMode && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
              Module 2 • Interactive System Calls & OS Services Simulator
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              How Does an Application Communicate With the Operating System?
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all ${
                activeMode === 'KERNEL'
                  ? 'bg-rose-500/20 text-rose-300 border-rose-400/50 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                  : 'bg-blue-500/20 text-blue-300 border-blue-400/50'
              }`}
            >
              CPU MODE: {activeMode} (Bit = {activeMode === 'KERNEL' ? '0' : '1'})
            </span>
          </div>
        </div>
      )}

      {/* Main Interactive Workspace */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: System Call Selector + Parameters */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-5 space-y-5">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
              <Terminal className="w-4 h-4 text-blue-400" />
              1. System-Call Selector
            </h2>
            <div className="space-y-2">
              {SIMULATED_SYSCALLS.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => handleSelectCall(sc.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    selectedCallId === sc.id
                      ? 'bg-blue-600/25 border-blue-400 text-white shadow'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{sc.name}</span>
                    <span className="text-[10px] font-mono text-purple-300">{sc.category}</span>
                  </div>
                  <p className="text-[11px] font-mono text-blue-300 mt-1">{sc.signature}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Parameter Inputs */}
          <div className="pt-3 border-t border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              2. Parameter Input
            </h3>
            {Object.entries(params).map(([key, val]) => (
              <div key={key}>
                <label className="text-[11px] text-slate-400 block mb-1">
                  {selectedCall.paramLabels[key] || key}
                </label>
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setParams({ ...params, [key]: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-slate-100 focus:outline-none focus:border-blue-400"
                />
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              onClick={() => {
                if (currentStep >= selectedCall.steps.length) handleReset();
                setIsRunning(!isRunning);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isRunning ? 'Pause' : 'Run'}
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                advanceStep(currentStep === 0 ? 1 : currentStep + 1);
              }}
              disabled={currentStep >= selectedCall.steps.length}
              className="inline-flex items-center gap-1 py-2.5 px-3 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40"
            >
              <StepForward className="w-3.5 h-3.5" /> Step
            </button>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 py-2.5 px-3 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-300 hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Center: Animated Architecture Diagram */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">
              Live Execution Flow (Click any block)
            </h2>
            <span className="text-xs font-mono text-blue-300">
              Step {currentStep} / {selectedCall.steps.length}
            </span>
          </div>

          <div className="space-y-2.5 py-2">
            {(
              [
                { id: 'app', label: 'USER APPLICATION', sub: 'User Mode (Bit = 1)', icon: AppWindow, zone: 'USER' },
                { id: 'interface', label: 'SYSTEM CALL INTERFACE', sub: 'Trap / Syscall Table', icon: Layers, zone: 'TRANSITION' },
                { id: 'kernel', label: 'KERNEL', sub: 'Kernel Mode (Bit = 0)', icon: Shield, zone: 'KERNEL' },
                { id: 'hardware', label: 'HARDWARE / SYSTEM RESOURCES', sub: 'CPU, Disk, RAM, Devices', icon: HardDrive, zone: 'KERNEL' },
              ] as const
            ).map((node, i) => {
              const Icon = node.icon;
              const isActive = activeStepObj?.activeNode === node.id;
              return (
                <React.Fragment key={node.id}>
                  <motion.button
                    animate={isActive ? { scale: 1.03 } : { scale: 1 }}
                    onClick={() => setInspectedNode(node.id)}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isActive
                        ? node.zone === 'KERNEL'
                          ? 'bg-rose-500/20 border-rose-400 shadow-[0_0_25px_rgba(244,63,94,0.3)]'
                          : 'bg-blue-500/25 border-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.3)]'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          isActive ? 'bg-white/15 text-white' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white tracking-wide">{node.label}</p>
                        <p className="text-[11px] text-slate-400">{node.sub}</p>
                      </div>
                    </div>
                    {isActive && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/15 text-white animate-pulse">
                        ACTIVE
                      </span>
                    )}
                  </motion.button>

                  {i < 3 && (
                    <div className="flex justify-center">
                      <ArrowDown
                        className={`w-4 h-4 ${
                          isActive ? 'text-cyan-400 animate-bounce' : 'text-slate-600'
                        }`}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Current Step & Clicked Component Info */}
          <div className="space-y-2.5">
            {activeStepObj && (
              <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-400/40">
                <p className="text-xs font-bold text-blue-200">
                  Step {activeStepObj.step}: {activeStepObj.title}
                </p>
                <p className="text-xs text-slate-200 mt-1">{activeStepObj.detail}</p>
              </div>
            )}

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <p className="text-[11px] font-semibold text-purple-300">
                Component Info: {ARCH_INFO[inspectedNode].title}
              </p>
              <p className="text-xs text-slate-300 mt-0.5">{ARCH_INFO[inspectedNode].desc}</p>
            </div>
          </div>
        </div>

        {/* Right: Call & Result Panel + Event Log */}
        <div className="lg:col-span-3 space-y-5">
          <div className="glass-panel rounded-2xl p-4 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Call & Result Panel
            </h2>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div>
                <span className="text-[10px] text-slate-400">INVOKED CALL</span>
                <p className="text-xs font-mono text-blue-300 font-semibold">
                  {selectedCall.signature}
                </p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400">STATUS</span>
                <p className="text-xs font-semibold text-emerald-300">
                  {currentStep === 0
                    ? 'Idle / Ready'
                    : currentStep === selectedCall.steps.length
                    ? 'Completed (Returned to User Mode)'
                    : `Executing Step ${currentStep}...`}
                </p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400">OUTPUT / RETURN</span>
                <p className="text-xs font-mono text-slate-200 mt-0.5 break-words">{resultText}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-4 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Event Log
            </h2>
            <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
              {eventLog.length === 0 ? (
                <p className="text-xs text-slate-500 italic">
                  No events yet. Click Run or Step to trace the mode transitions.
                </p>
              ) : (
                eventLog.map((entry, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-slate-950/90 border border-slate-800 text-[11px] space-y-1"
                  >
                    <div className="flex items-center justify-between font-mono">
                      <span className="text-slate-500">{entry.time}</span>
                      <span
                        className={
                          entry.mode === 'KERNEL' ? 'text-rose-400 font-bold' : 'text-blue-400 font-bold'
                        }
                      >
                        {entry.mode}
                      </span>
                    </div>
                    <p className="text-slate-300 leading-snug">{entry.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Educational Reference Sections (hidden in compact presentation view) */}
      {!presentationMode && (
        <>
          {/* 6 System Call Categories */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              Six Major Categories of System Calls
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SYSCALL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="glass-panel rounded-2xl p-4 space-y-2">
                  <div
                    className={`inline-block px-2.5 py-1 rounded-lg text-xs font-bold text-white bg-gradient-to-r ${cat.color}`}
                  >
                    {cat.name}
                  </div>
                  <p className="text-xs text-slate-300">{cat.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cat.examples.map((ex) => (
                      <code
                        key={ex}
                        className="text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-blue-300"
                      >
                        {ex}
                      </code>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Mode vs Kernel Mode + API vs System Call */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-blue-400" />
                User Mode vs Kernel Mode
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 pr-3">Aspect</th>
                      <th className="py-2 pr-3 text-blue-300">User Mode (Bit = 1)</th>
                      <th className="py-2 text-rose-300">Kernel Mode (Bit = 0)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-300">
                    <tr>
                      <td className="py-2 pr-3 font-semibold">Access</td>
                      <td className="py-2 pr-3">Restricted memory & no direct hardware</td>
                      <td className="py-2">Full unrestricted hardware & memory</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 font-semibold">Crash Impact</td>
                      <td className="py-2 pr-3">Only that single app closes</td>
                      <td className="py-2">Can crash entire OS (Kernel Panic / BSOD)</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 font-semibold">Examples</td>
                      <td className="py-2 pr-3">Browser, Word, Games</td>
                      <td className="py-2">Device Drivers, Scheduler, VFS</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-lg font-bold text-white">
                API vs System Call — What’s the Difference?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Developers rarely write raw assembly trap instructions. Instead, they call high-level{' '}
                <strong className="text-blue-300">APIs</strong> (like C <code className="text-purple-300">printf()</code>, POSIX, or Win32 API).
                Behind the scenes, that API function invokes one or more{' '}
                <strong className="text-emerald-300">System Calls</strong> (like <code className="text-purple-300">write()</code>)
                to actually ask the Kernel for hardware access.
              </p>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300">
                App: printf("Hi") → C Library API → Syscall: write(1, "Hi", 2) → Kernel → Screen
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
