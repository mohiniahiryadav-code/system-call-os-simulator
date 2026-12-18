import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import {
  BOOT_ORDER_ITEMS,
  COMPONENT_MATCH_ITEMS,
  MODE_CLASSIFY_ITEMS,
  SYSCALL_MATCH_ITEMS,
} from '../data/quizzesAndPracticeData';

const INITIAL_SHUFFLED_BOOT = [
  BOOT_ORDER_ITEMS[3],
  BOOT_ORDER_ITEMS[0],
  BOOT_ORDER_ITEMS[5],
  BOOT_ORDER_ITEMS[1],
  BOOT_ORDER_ITEMS[4],
  BOOT_ORDER_ITEMS[2],
];

export const PracticeLab: React.FC = () => {
  const { markActivityCompleted, progress } = useLearning();
  const [activeTab, setActiveTab] = useState<number>(1);

  // Activity 1: Drag & Drop Boot Sequence
  const [bootList, setBootList] = useState(INITIAL_SHUFFLED_BOOT);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [bootFeedback, setBootFeedback] = useState<string | null>(null);

  // Activity 2: Match OS Components
  const [compAnswers, setCompAnswers] = useState<Record<string, string>>({});
  const [compFeedback, setCompFeedback] = useState<string | null>(null);

  // Activity 3: User Mode vs Kernel Mode
  const [modeAnswers, setModeAnswers] = useState<Record<string, 'User Mode' | 'Kernel Mode'>>({});
  const [modeFeedback, setModeFeedback] = useState<string | null>(null);

  // Activity 4: Identify Architecture
  const [archChoice, setArchChoice] = useState<string>('');
  const [archFeedback, setArchFeedback] = useState<string | null>(null);

  // Activity 5: Match System Call Categories
  const [sysAnswers, setSysAnswers] = useState<Record<string, string>>({});
  const [sysFeedback, setSysFeedback] = useState<string | null>(null);

  // Activity 6: Predict System Service Behavior
  const [predChoice, setPredChoice] = useState<string>('');
  const [predFeedback, setPredFeedback] = useState<string | null>(null);

  const moveBootItem = (from: number, to: number) => {
    if (to < 0 || to >= bootList.length) return;
    const copy = [...bootList];
    const [removed] = copy.splice(from, 1);
    copy.splice(to, 0, removed);
    setBootList(copy);
    setBootFeedback(null);
  };

  const checkBootOrder = () => {
    const isCorrect = bootList.every((item, idx) => item.order === idx + 1);
    if (isCorrect) {
      setBootFeedback('correct');
      markActivityCompleted('act-1');
    } else {
      setBootFeedback('wrong');
    }
  };

  const checkComponents = () => {
    const allCorrect = COMPONENT_MATCH_ITEMS.every(
      (item) => compAnswers[item.id] === item.component
    );
    if (allCorrect) {
      setCompFeedback('correct');
      markActivityCompleted('act-2');
    } else {
      setCompFeedback('wrong');
    }
  };

  const checkModes = () => {
    const allCorrect = MODE_CLASSIFY_ITEMS.every((item) => modeAnswers[item.id] === item.mode);
    if (allCorrect) {
      setModeFeedback('correct');
      markActivityCompleted('act-3');
    } else {
      setModeFeedback('wrong');
    }
  };

  const checkArch = (choice: string) => {
    setArchChoice(choice);
    if (choice === 'Microkernel') {
      setArchFeedback('correct');
      markActivityCompleted('act-4');
    } else {
      setArchFeedback('wrong');
    }
  };

  const checkSyscalls = () => {
    const allCorrect = SYSCALL_MATCH_ITEMS.every(
      (item) => sysAnswers[item.id] === item.category
    );
    if (allCorrect) {
      setSysFeedback('correct');
      markActivityCompleted('act-5');
    } else {
      setSysFeedback('wrong');
    }
  };

  const checkPrediction = (choice: string) => {
    setPredChoice(choice);
    if (choice === 'trap') {
      setPredFeedback('correct');
      markActivityCompleted('act-6');
    } else {
      setPredFeedback('wrong');
    }
  };

  const activities = [
    { id: 1, title: '1. Boot Order (Drag & Drop)' },
    { id: 2, title: '2. Match OS Components' },
    { id: 3, title: '3. User vs Kernel Mode' },
    { id: 4, title: '4. Identify Architecture' },
    { id: 5, title: '5. Match System Calls' },
    { id: 6, title: '6. Predict Syscall Behavior' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Module 7 • Try It Yourself (Practice Laboratory)
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          Hands-On Interactive OS Activities
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Complete all 6 interactive lab challenges to earn XP and master OS fundamentals.
        </p>
      </div>

      {/* Activity Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {activities.map((act) => {
          const done = progress.completedActivities.includes(`act-${act.id}`);
          return (
            <button
              key={act.id}
              onClick={() => setActiveTab(act.id)}
              className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between gap-1.5 ${
                activeTab === act.id
                  ? 'bg-blue-600/25 border-blue-400 text-white'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span className="truncate">{act.title}</span>
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Active Activity Card */}
      <div className="glass-panel rounded-2xl p-6 space-y-5">
        {/* ACTIVITY 1: BOOT ORDER DRAG & DROP */}
        {activeTab === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Activity 1: Arrange the 6 Boot Stages in Correct Order
                </h2>
                <p className="text-xs text-slate-400">
                  Drag and drop the cards (or use Up/Down arrows) from Power ON (top) to Desktop (bottom).
                </p>
              </div>
              <button
                onClick={() => {
                  setBootList(INITIAL_SHUFFLED_BOOT);
                  setBootFeedback(null);
                }}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Shuffle
              </button>
            </div>

            <div className="space-y-2">
              {bootList.map((item, idx) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragIdx !== null && dragIdx !== idx) {
                      moveBootItem(dragIdx, idx);
                    }
                    setDragIdx(null);
                  }}
                  className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-blue-400/60 flex items-center justify-between gap-3 cursor-grab active:cursor-grabbing"
                >
                  <div className="flex items-center gap-3">
                    <GripVertical className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-mono text-blue-400">#{idx + 1}</span>
                    <span className="text-xs sm:text-sm font-medium text-white">
                      {item.label.replace(/^\d+\.\s*/, '')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveBootItem(idx, idx - 1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded bg-slate-800 text-slate-300 disabled:opacity-30"
                      aria-label="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => moveBootItem(idx, idx + 1)}
                      disabled={idx === bootList.length - 1}
                      className="p-1.5 rounded bg-slate-800 text-slate-300 disabled:opacity-30"
                      aria-label="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={checkBootOrder}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
            >
              Verify Boot Sequence
            </button>

            {bootFeedback === 'correct' && (
              <FeedbackBox ok text="Perfect! Power ON & POST → Bootloader → Kernel → System Services → Login → Desktop." />
            )}
            {bootFeedback === 'wrong' && (
              <FeedbackBox text="Not quite right! Hint: BIOS/POST always runs first, then Bootloader loads Kernel, then Services, Login, and Desktop." />
            )}
          </div>
        )}

        {/* ACTIVITY 2: MATCH OS COMPONENTS */}
        {activeTab === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Activity 2: Match OS Components With Their Responsibilities
            </h2>
            <div className="space-y-3">
              {COMPONENT_MATCH_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <p className="text-xs sm:text-sm text-slate-200">{item.responsibility}</p>
                  <select
                    value={compAnswers[item.id] || ''}
                    onChange={(e) => {
                      setCompAnswers({ ...compAnswers, [item.id]: e.target.value });
                      setCompFeedback(null);
                    }}
                    className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-blue-300 font-semibold"
                  >
                    <option value="">Select Component...</option>
                    {COMPONENT_MATCH_ITEMS.map((c) => (
                      <option key={c.component} value={c.component}>
                        {c.component}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <button
              onClick={checkComponents}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
            >
              Check Matches
            </button>
            {compFeedback === 'correct' && (
              <FeedbackBox ok text="Awesome! All 4 OS components matched accurately." />
            )}
            {compFeedback === 'wrong' && (
              <FeedbackBox text="Some matches need another look. Remember: BIOS runs POST, Bootloader loads Kernel, PCB stores process info." />
            )}
          </div>
        )}

        {/* ACTIVITY 3: USER VS KERNEL MODE */}
        {activeTab === 3 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Activity 3: Identify User Mode vs Kernel Mode Operations
            </h2>
            <div className="space-y-3">
              {MODE_CLASSIFY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <p className="text-xs sm:text-sm text-slate-200">{item.operation}</p>
                  <div className="flex items-center gap-2 shrink-0">
                    {(['User Mode', 'Kernel Mode'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => {
                          setModeAnswers({ ...modeAnswers, [item.id]: m });
                          setModeFeedback(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          modeAnswers[item.id] === m
                            ? m === 'Kernel Mode'
                              ? 'bg-rose-500/25 border-rose-400 text-rose-200'
                              : 'bg-blue-500/25 border-blue-400 text-blue-200'
                            : 'bg-slate-950 border-slate-700 text-slate-400'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={checkModes}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
            >
              Check Classifications
            </button>
            {modeFeedback === 'correct' && (
              <FeedbackBox ok text="Spot on! Direct disk I/O and Page Table edits require Kernel Mode; typing & math run in User Mode." />
            )}
            {modeFeedback === 'wrong' && (
              <FeedbackBox text="Check again: Any operation touching hardware sectors or CPU memory protection tables needs Kernel Mode." />
            )}
          </div>
        )}

        {/* ACTIVITY 4: IDENTIFY ARCHITECTURE */}
        {activeTab === 4 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Activity 4: Identify the OS Architecture from the Diagram
            </h2>
            <div className="p-5 rounded-2xl bg-slate-950 border border-indigo-500/35 text-center space-y-2 font-mono text-xs">
              <p className="text-slate-200">[ User Applications ]</p>
              <p className="text-blue-400">↓</p>
              <p className="text-emerald-300 font-bold">
                [ Tiny Core Kernel (IPC + Basic Scheduling) ] ↔ Message Passing ↔ [ External File System & Drivers ]
              </p>
              <p className="text-blue-400">↓</p>
              <p className="text-slate-300">[ Hardware ]</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {['Monolithic', 'Layered', 'Microkernel'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => checkArch(opt)}
                  className={`p-4 rounded-xl border text-sm font-bold transition-all ${
                    archChoice === opt
                      ? opt === 'Microkernel'
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                        : 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-blue-400'
                  }`}
                >
                  {opt} Architecture
                </button>
              ))}
            </div>
            {archFeedback === 'correct' && (
              <FeedbackBox ok text="Correct! Microkernels keep a tiny core and run File System & Drivers externally via Message Passing." />
            )}
            {archFeedback === 'wrong' && (
              <FeedbackBox text="Not quite! Notice the tiny core + external services communicating via Message Passing." />
            )}
          </div>
        )}

        {/* ACTIVITY 5: MATCH SYSTEM CALL CATEGORIES */}
        {activeTab === 5 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Activity 5: Match System Call Categories With Their Functions
            </h2>
            <div className="space-y-3">
              {SYSCALL_MATCH_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <code className="text-xs sm:text-sm text-cyan-300">{item.example}</code>
                  <select
                    value={sysAnswers[item.id] || ''}
                    onChange={(e) => {
                      setSysAnswers({ ...sysAnswers, [item.id]: e.target.value });
                      setSysFeedback(null);
                    }}
                    className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-purple-300 font-semibold"
                  >
                    <option value="">Select Category...</option>
                    {SYSCALL_MATCH_ITEMS.map((c) => (
                      <option key={c.category} value={c.category}>
                        {c.category}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <button
              onClick={checkSyscalls}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
            >
              Verify Categories
            </button>
            {sysFeedback === 'correct' && (
              <FeedbackBox ok text="Great job! You correctly categorized Process Control, File Management, IPC, and Protection calls." />
            )}
            {sysFeedback === 'wrong' && (
              <FeedbackBox text="Hint: fork/exit = Process Control; open/read = File Management; pipe = Communication; chmod = Protection." />
            )}
          </div>
        )}

        {/* ACTIVITY 6: PREDICT SYSTEM SERVICE BEHAVIOR */}
        {activeTab === 6 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Activity 6: Predict What Happens Next
            </h2>
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-700 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <Wrench className="w-4 h-4 text-blue-400 inline mr-2" />
              Scenario: A student’s C program running in <strong>User Mode</strong> calls{' '}
              <code className="text-cyan-300">read(fd, buffer, 100)</code> to load data from an SSD.
              What happens immediately at the CPU level?
            </div>
            <div className="space-y-2.5">
              {[
                {
                  id: 'direct',
                  text: 'The C program directly reads the SSD hardware sectors in User Mode.',
                },
                {
                  id: 'trap',
                  text: 'A software trap invokes the System Call Interface, flipping the CPU Mode Bit from 1 to 0 (Kernel Mode) so the Kernel performs the read safely.',
                },
                {
                  id: 'reboot',
                  text: 'The computer reboots to BIOS/POST to open the file.',
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => checkPrediction(opt.id)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all ${
                    predChoice === opt.id
                      ? opt.id === 'trap'
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                        : 'bg-rose-500/20 border-rose-400 text-rose-100'
                      : 'bg-slate-900/80 border-slate-800 text-slate-200 hover:border-blue-400'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
            {predFeedback === 'correct' && (
              <FeedbackBox ok text="Exact! The trap switches CPU to Kernel Mode (bit = 0), Kernel reads the SSD, copies data to buffer, and returns to User Mode." />
            )}
            {predFeedback === 'wrong' && (
              <FeedbackBox text="Not quite! User Mode apps cannot touch SSD hardware directly—they must trap into Kernel Mode." />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const FeedbackBox: React.FC<{ ok?: boolean; text: string }> = ({ ok, text }) => (
  <div
    className={`p-3.5 rounded-xl border text-xs flex items-start gap-2 ${
      ok
        ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
        : 'bg-amber-500/15 border-amber-400/50 text-amber-200'
    }`}
  >
    <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
    <span>{text}</span>
  </div>
);
