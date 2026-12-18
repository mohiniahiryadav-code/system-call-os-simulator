import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Folder,
  Globe,
  HardDrive,
  Lightbulb,
  Lock,
  Monitor,
  Pause,
  Play,
  Power,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  User,
  Volume2,
  Wifi,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { BOOT_STAGES } from '../data/simulatorsData';

type SpeedOption = 'Slow' | 'Normal' | 'Fast';
const SPEED_MS: Record<SpeedOption, number> = {
  Slow: 4500,
  Normal: 2800,
  Fast: 1600,
};

interface BootSimulatorProps {
  presentationMode?: boolean;
  externalStage?: number;
  onStageChange?: (stage: number) => void;
}

export const BootSimulator: React.FC<BootSimulatorProps> = ({
  presentationMode = false,
  externalStage,
  onStageChange,
}) => {
  const { language, unlockBadge, markTopicCompleted } = useLearning();

  const [poweredOn, setPoweredOn] = useState(false);
  const [internalStage, setInternalStage] = useState(1);
  const stage = externalStage ?? internalStage;

  const setStage = (next: number) => {
    const clamped = Math.max(1, Math.min(6, next));
    setInternalStage(clamped);
    onStageChange?.(clamped);
  };

  const [autoPlay, setAutoPlay] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<SpeedOption>('Normal');
  const [simpleMode, setSimpleMode] = useState(false);

  // Stage-specific interactive states
  const [postStep, setPostStep] = useState(0);
  const [kernelLoadPct, setKernelLoadPct] = useState(0);
  const [activeSubsystems, setActiveSubsystems] = useState<number>(0);
  const [servicesReady, setServicesReady] = useState<number>(0);
  const [demoUsername, setDemoUsername] = useState('student_os');
  const [loginError, setLoginError] = useState('');

  // Reset sub-animations whenever stage changes
  useEffect(() => {
    if (!poweredOn && externalStage === undefined) return;
    setPostStep(0);
    setKernelLoadPct(0);
    setActiveSubsystems(0);
    setServicesReady(0);

    const factor = speed === 'Slow' ? 1.5 : speed === 'Fast' ? 0.6 : 1;

    if (stage === 1) {
      const timers = [1, 2, 3, 4].map((i) =>
        setTimeout(() => setPostStep(i), i * 450 * factor)
      );
      return () => timers.forEach(clearTimeout);
    }
    if (stage === 2) {
      const interval = setInterval(() => {
        setKernelLoadPct((prev) => (prev >= 100 ? 100 : prev + 10));
      }, 150 * factor);
      return () => clearInterval(interval);
    }
    if (stage === 3) {
      const timers = [1, 2, 3, 4].map((i) =>
        setTimeout(() => setActiveSubsystems(i), i * 420 * factor)
      );
      return () => timers.forEach(clearTimeout);
    }
    if (stage === 4) {
      const timers = [1, 2, 3, 4].map((i) =>
        setTimeout(() => setServicesReady(i), i * 420 * factor)
      );
      return () => timers.forEach(clearTimeout);
    }
    if (stage === 6) {
      unlockBadge('boot-master');
      markTopicCompleted('booting-process');
    }
  }, [stage, poweredOn, speed, externalStage, unlockBadge, markTopicCompleted]);

  // Auto-play progression (pauses at Stage 5 so user can click Login, unless in presentation mode)
  useEffect(() => {
    if (!poweredOn || !autoPlay || isPaused) return;
    if (stage === 5 && !presentationMode) return;
    if (stage >= 6) {
      setAutoPlay(false);
      return;
    }
    const timer = setTimeout(() => {
      setStage(stage + 1);
    }, SPEED_MS[speed]);
    return () => clearTimeout(timer);
  }, [poweredOn, autoPlay, isPaused, stage, speed, presentationMode]);

  const handlePowerOn = () => {
    setPoweredOn(true);
    setStage(1);
    setIsPaused(false);
  };

  const handleRestart = () => {
    setPoweredOn(true);
    setStage(1);
    setIsPaused(false);
    setAutoPlay(false);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoUsername.trim()) {
      setLoginError('Please enter a demonstration username.');
      return;
    }
    setLoginError('');
    setStage(6);
  };

  const currentData = BOOT_STAGES[stage - 1];
  const activeFlag = poweredOn || presentationMode;

  return (
    <div className={presentationMode ? 'space-y-4' : 'max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6'}>
      {!presentationMode && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Module 1 • Interactive Boot Sequence Simulator
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              How Does a Computer Start? From Power ON to Desktop
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-blue-300">
              Stage {activeFlag ? stage : 0} / 6
            </span>
            <button
              onClick={() => setSimpleMode(!simpleMode)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                simpleMode
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-blue-400/50'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              Explain in Simple Language
            </button>
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="glass-panel rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-200">
            {activeFlag ? `Stage ${stage}: ${currentData.title}` : 'Computer Powered Off — Click Power Button to Start'}
          </span>
          <span className="font-mono text-blue-300">
            {activeFlag ? `${Math.round((stage / 6) * 100)}%` : '0%'}
          </span>
        </div>
        <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden">
          <motion.div
            animate={{ width: activeFlag ? `${(stage / 6) * 100}%` : '0%' }}
            transition={{ duration: 0.4 }}
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
          />
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
          {BOOT_STAGES.map((s) => (
            <button
              key={s.stage}
              onClick={() => {
                setPoweredOn(true);
                setStage(s.stage);
              }}
              className={`px-2 py-1.5 rounded-lg text-[11px] font-medium border text-left truncate transition-all ${
                activeFlag && stage === s.stage
                  ? 'bg-blue-600/30 border-blue-400 text-white shadow'
                  : activeFlag && stage > s.stage
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {s.stage}. {s.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Main Simulator Workspace */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Computer Screen & Hardware Animation */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-5 space-y-5">
          {/* Monitor Bezel */}
          <div className="rounded-2xl bg-[#030612] border-4 border-slate-800 shadow-2xl overflow-hidden">
            {/* Screen Top Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-blue-400" />
                <span className="text-[11px] font-mono text-slate-300">
                  OS-EXPLORER VIRTUAL MACHINE
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-slate-400">
                  {activeFlag ? currentData.highlightedComponent : 'OFFLINE'}
                </span>
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    activeFlag ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-rose-500/60'
                  }`}
                />
              </div>
            </div>

            {/* Screen Canvas */}
            <div className="min-h-[340px] sm:min-h-[370px] p-5 flex flex-col justify-center relative">
              {!activeFlag ? (
                <div className="flex flex-col items-center justify-center text-center space-y-4 py-8">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={handlePowerOn}
                    className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.5)] border-4 border-blue-300/40 group cursor-pointer"
                    aria-label="Power On Computer"
                  >
                    <Power className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
                  </motion.button>
                  <div>
                    <p className="font-display text-lg font-bold text-white">
                      Click the Power Button to Boot
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Experience all 6 stages from BIOS/UEFI POST to your Desktop.
                    </p>
                  </div>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {/* STAGE 1: POWER ON & POST */}
                  {stage === 1 && (
                    <motion.div
                      key="stage1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="font-mono text-xs text-cyan-400 font-bold">
                          UEFI / BIOS v4.2 — POWER-ON SELF-TEST (POST)
                        </span>
                        <span className="font-mono text-[11px] text-emerald-400">
                          VOLTAGE: 12.0V OK
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/40 text-center">
                          <Cpu className="w-7 h-7 text-blue-400 mx-auto mb-1 animate-pulse" />
                          <p className="text-xs font-bold text-white">CPU</p>
                          <p className="text-[10px] text-emerald-400 font-mono">
                            {postStep >= 1 ? 'PASS ✓' : 'TESTING...'}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/40 text-center">
                          <HardDrive className="w-7 h-7 text-purple-400 mx-auto mb-1" />
                          <p className="text-xs font-bold text-white">RAM (16 GB)</p>
                          <p className="text-[10px] text-emerald-400 font-mono">
                            {postStep >= 2 ? 'PASS ✓' : 'TESTING...'}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/40 text-center">
                          <Monitor className="w-7 h-7 text-indigo-400 mx-auto mb-1" />
                          <p className="text-xs font-bold text-white">Motherboard & I/O</p>
                          <p className="text-[10px] text-emerald-400 font-mono">
                            {postStep >= 3 ? 'PASS ✓' : 'TESTING...'}
                          </p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-xs space-y-1">
                        <p className="text-slate-300">&gt; Reading Firmware ROM at 0xFFFFFFF0...</p>
                        {postStep >= 1 && <p className="text-emerald-400">&gt; CPU Registers & Cache: OK</p>}
                        {postStep >= 2 && <p className="text-emerald-400">&gt; Memory Check 16384 MB: OK</p>}
                        {postStep >= 3 && <p className="text-emerald-400">&gt; NVMe Boot Drive Detected: OK</p>}
                        {postStep >= 4 && (
                          <p className="text-cyan-300 font-bold pt-1">
                            ✓ Hardware Check Complete! Searching for Bootloader...
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 2: BOOTLOADER */}
                  {stage === 2 && (
                    <motion.div
                      key="stage2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-purple-300 font-bold">
                          GRUB / EFI BOOTLOADER ACTIVE
                        </span>
                        <span className="font-mono text-xs text-blue-300">{kernelLoadPct}%</span>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-center w-full sm:w-1/3">
                          <p className="text-[10px] text-slate-400">FIRMWARE</p>
                          <p className="text-xs font-bold text-slate-200 mt-0.5">BIOS / UEFI</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-cyan-400 animate-pulse rotate-90 sm:rotate-0 shrink-0" />
                        <div className="p-3 rounded-xl bg-purple-500/20 border-2 border-purple-400 text-center w-full sm:w-1/3 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                          <p className="text-[10px] text-purple-300 font-bold">HIGHLIGHTED</p>
                          <p className="text-xs font-bold text-white mt-0.5">Bootloader</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-emerald-400 animate-pulse rotate-90 sm:rotate-0 shrink-0" />
                        <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-400/50 text-center w-full sm:w-1/3">
                          <p className="text-[10px] text-blue-300">MAIN MEMORY</p>
                          <p className="text-xs font-bold text-white mt-0.5">RAM (Kernel)</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-mono text-slate-300">
                          <span>Loading OS Kernel (/boot/vmlinuz) into RAM...</span>
                          <span>{kernelLoadPct}%</span>
                        </div>
                        <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                          <div
                            style={{ width: `${kernelLoadPct}%` }}
                            className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-150"
                          />
                        </div>
                        {kernelLoadPct >= 100 && (
                          <p className="text-xs font-mono text-emerald-400">
                            ✓ Kernel loaded into RAM! Transferring control to Kernel entry point...
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 3: KERNEL INITIALIZATION */}
                  {stage === 3 && (
                    <motion.div
                      key="stage3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="text-center">
                        <span className="font-mono text-xs text-blue-300 font-bold">
                          KERNEL TAKING CONTROL OF HARDWARE
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 items-center">
                        {[
                          { label: 'Memory Manager', idx: 1 },
                          { label: 'Process Manager', idx: 2 },
                        ].map((sub) => (
                          <div
                            key={sub.label}
                            className={`p-3 rounded-xl border text-center transition-all ${
                              activeSubsystems >= sub.idx
                                ? 'bg-emerald-500/15 border-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.25)]'
                                : 'bg-slate-900/70 border-slate-800 opacity-50'
                            }`}
                          >
                            <p className="text-xs font-bold text-white">{sub.label}</p>
                            <p className="text-[10px] font-mono text-emerald-300 mt-1">
                              {activeSubsystems >= sub.idx ? 'ACTIVE ✓' : 'WAITING'}
                            </p>
                          </div>
                        ))}

                        <div className="col-span-2 sm:col-span-1 sm:row-span-2 p-4 rounded-2xl bg-gradient-to-br from-blue-600/30 to-purple-600/30 border-2 border-blue-400 text-center shadow-[0_0_30px_rgba(59,130,246,0.35)]">
                          <Sparkles className="w-7 h-7 text-blue-300 mx-auto mb-1 animate-spin" style={{ animationDuration: '6s' }} />
                          <p className="font-display text-sm font-extrabold text-white">KERNEL</p>
                          <p className="text-[10px] text-blue-200 mt-1">Core OS Brain</p>
                        </div>

                        {[
                          { label: 'CPU Scheduler', idx: 3 },
                          { label: 'Device Drivers', idx: 4 },
                        ].map((sub) => (
                          <div
                            key={sub.label}
                            className={`p-3 rounded-xl border text-center transition-all ${
                              activeSubsystems >= sub.idx
                                ? 'bg-emerald-500/15 border-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.25)]'
                                : 'bg-slate-900/70 border-slate-800 opacity-50'
                            }`}
                          >
                            <p className="text-xs font-bold text-white">{sub.label}</p>
                            <p className="text-[10px] font-mono text-emerald-300 mt-1">
                              {activeSubsystems >= sub.idx ? 'ACTIVE ✓' : 'WAITING'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 4: SYSTEM SERVICES */}
                  {stage === 4 && (
                    <motion.div
                      key="stage4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <p className="font-mono text-xs text-indigo-300 font-bold">
                        PID 1 (INIT / SYSTEMD) — STARTING BACKGROUND SERVICES
                      </p>
                      <div className="space-y-2">
                        {[
                          { name: 'Network & Wi-Fi Daemon', icon: Wifi, idx: 1 },
                          { name: 'Audio & Media Server', icon: Volume2, idx: 2 },
                          { name: 'Security & Firewall Service', icon: ShieldCheck, idx: 3 },
                          { name: 'Display & Graphics Server', icon: Monitor, idx: 4 },
                        ].map((srv) => {
                          const Icon = srv.icon;
                          const ready = servicesReady >= srv.idx;
                          return (
                            <div
                              key={srv.name}
                              className="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-slate-800"
                            >
                              <div className="flex items-center gap-3">
                                <Icon className={`w-4 h-4 ${ready ? 'text-emerald-400' : 'text-amber-400'}`} />
                                <span className="text-xs font-semibold text-white">{srv.name}</span>
                              </div>
                              <span
                                className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full ${
                                  ready
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                                }`}
                              >
                                {ready ? 'Running ✓' : 'Initializing...'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 5: LOGIN MANAGER */}
                  {stage === 5 && (
                    <motion.div
                      key="stage5"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="max-w-xs mx-auto w-full bg-slate-900/95 border border-indigo-500/40 rounded-2xl p-5 text-center shadow-2xl space-y-4"
                    >
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto">
                        <User className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">OS Explorer Login Manager</p>
                        <p className="text-[11px] text-slate-400">
                          Simulated educational login (no real password needed)
                        </p>
                      </div>
                      <form onSubmit={handleLoginSubmit} className="space-y-3 text-left">
                        <div>
                          <label className="text-[11px] text-slate-300 font-medium block mb-1">
                            Demo Username
                          </label>
                          <input
                            type="text"
                            value={demoUsername}
                            onChange={(e) => setDemoUsername(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-400"
                            placeholder="Enter any name"
                          />
                        </div>
                        {loginError && <p className="text-[11px] text-rose-400">{loginError}</p>}
                        <button
                          type="submit"
                          className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          Login to Desktop
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {/* STAGE 6: DESKTOP ENVIRONMENT */}
                  {stage === 6 && (
                    <motion.div
                      key="stage6"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col justify-between bg-gradient-to-br from-blue-950/70 via-indigo-950/60 to-purple-950/70 rounded-xl p-4 border border-blue-400/30 space-y-4"
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-200 bg-slate-950/60 px-3 py-1.5 rounded-lg">
                        <span className="font-semibold">Welcome, {demoUsername || 'Student'}!</span>
                        <span className="flex items-center gap-2 text-emerald-300 font-mono">
                          <Wifi className="w-3.5 h-3.5" /> Online
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-3 py-2">
                        {[
                          { label: 'Files', icon: Folder, color: 'bg-amber-500/20 text-amber-300' },
                          { label: 'Browser', icon: Globe, color: 'bg-blue-500/20 text-blue-300' },
                          { label: 'Terminal', icon: Terminal, color: 'bg-emerald-500/20 text-emerald-300' },
                        ].map((app, idx) => {
                          const Icon = app.icon;
                          return (
                            <motion.div
                              key={app.label}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.12 }}
                              className="p-3 rounded-xl bg-slate-900/70 border border-slate-700/60 flex flex-col items-center gap-1.5"
                            >
                              <div className={`p-2 rounded-lg ${app.color}`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <span className="text-[11px] font-medium text-white">{app.label}</span>
                            </motion.div>
                          );
                        })}
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/50 flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                        <p className="text-xs font-bold text-emerald-100">
                          Congratulations! Your Operating System is Ready.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Simulator Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {!activeFlag ? (
                <button
                  onClick={handlePowerOn}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white"
                >
                  <Play className="w-3.5 h-3.5" /> Start
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      if (!autoPlay) {
                        setAutoPlay(true);
                        setIsPaused(false);
                      } else {
                        setIsPaused(!isPaused);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white"
                  >
                    {!autoPlay ? (
                      <>
                        <Play className="w-3.5 h-3.5" /> Auto Play
                      </>
                    ) : isPaused ? (
                      <>
                        <Play className="w-3.5 h-3.5" /> Resume
                      </>
                    ) : (
                      <>
                        <Pause className="w-3.5 h-3.5" /> Pause
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Restart
                  </button>
                </>
              )}

              <button
                disabled={!activeFlag || stage <= 1}
                onClick={() => setStage(stage - 1)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-200 disabled:opacity-40"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <button
                disabled={!activeFlag || stage >= 6}
                onClick={() => setStage(stage + 1)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-200 disabled:opacity-40"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Animation Speed */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
              {(['Slow', 'Normal', 'Fast'] as SpeedOption[]).map((sp) => (
                <button
                  key={sp}
                  onClick={() => setSpeed(sp)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                    speed === sp ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Synchronized Educational Explanation Panel */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[11px] font-mono text-blue-400">
                STAGE {currentData.stage} EXPLANATION
              </span>
              <h2 className="font-display text-lg font-bold text-white">{currentData.title}</h2>
            </div>
            <ArrowDown className="w-4 h-4 text-purple-400 shrink-0" />
          </div>

          <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25">
            <p className="text-xs font-semibold text-blue-300 mb-1">
              {simpleMode
                ? 'Beginner-Friendly Simple Explanation'
                : language === 'hinglish'
                ? 'Simple Hinglish Explanation'
                : 'Simple Explanation'}
            </p>
            <p className="text-xs text-slate-200 leading-relaxed">
              {language === 'hinglish' && !simpleMode
                ? currentData.hinglishExplanation
                : currentData.simpleExplanation}
            </p>
          </div>

          {!simpleMode && (
            <>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <p className="text-xs font-semibold text-purple-300 mb-1">
                  Detailed Technical Explanation
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentData.technicalExplanation}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25">
                <p className="text-xs font-semibold text-amber-300 mb-1">Real-Life Analogy</p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {currentData.realLifeAnalogy}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                <p className="text-xs font-semibold text-emerald-300 mb-1">
                  Why This Stage Is Important
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">{currentData.whyImportant}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-200 mb-2">
                  What Happens Internally:
                </p>
                <ul className="space-y-1.5">
                  {currentData.whatHappensInternally.map((item, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-blue-400 font-mono mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
