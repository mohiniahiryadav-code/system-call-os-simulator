import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeftRight,
  Cpu,
  Layers,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { OS_STRUCTURE_COMPARISON } from '../data/simulatorsData';

type StructureTab = 'monolithic' | 'layered' | 'microkernel';

const MONO_MODULES = [
  { id: 'proc', name: 'Process Management', desc: 'Creates, schedules, and terminates processes inside kernel space.' },
  { id: 'mem', name: 'Memory Management', desc: 'Handles paging, virtual memory, and physical RAM allocation.' },
  { id: 'fs', name: 'File System', desc: 'Manages directories, inodes, and disk block mapping directly.' },
  { id: 'drv', name: 'Device Drivers', desc: 'Communicates directly with GPU, NIC, and storage controllers.' },
  { id: 'io', name: 'I/O Management', desc: 'Buffers, caches, and schedules all hardware I/O requests.' },
];

const LAYERED_ITEMS = [
  { layer: 5, name: 'User Applications', desc: 'Browsers, editors, and student programs running at the top.' },
  { layer: 4, name: 'User Interface / System Services', desc: 'Shells, window managers, and background daemons.' },
  { layer: 3, name: 'File & I/O Management', desc: 'Translates file operations into block requests for lower layers.' },
  { layer: 2, name: 'Memory & Process Management', desc: 'Schedules CPU time and allocates RAM frames.' },
  { layer: 1, name: 'Hardware Abstraction', desc: 'Hides raw CPU/motherboard differences behind clean interfaces.' },
  { layer: 0, name: 'Physical Hardware', desc: 'CPU, RAM chips, SSD, and motherboard buses.' },
];

const MICRO_SERVICES = [
  { id: 'fs', name: 'File System Server', desc: 'Runs in isolated user space! If it crashes, the kernel stays alive.' },
  { id: 'drv', name: 'Device Services', desc: 'Hardware drivers run as separate user-mode processes.' },
  { id: 'net', name: 'Networking Stack', desc: 'Handles TCP/IP packets externally and talks to Microkernel via IPC.' },
];

export const StructuresSimulator: React.FC<{ presentationMode?: boolean }> = ({
  presentationMode = false,
}) => {
  const { unlockBadge, markTopicCompleted } = useLearning();
  const [activeTab, setActiveTab] = useState<StructureTab>('monolithic');
  const [selectedMono, setSelectedMono] = useState(MONO_MODULES[0]);
  const [selectedLayer, setSelectedLayer] = useState(LAYERED_ITEMS[2]);
  const [selectedMicro, setSelectedMicro] = useState(MICRO_SERVICES[0]);
  const [highlightComparison, setHighlightComparison] = useState(false);

  const handleTabChange = (tab: StructureTab) => {
    setActiveTab(tab);
    unlockBadge('architecture-detective');
    markTopicCompleted('os-structures');
  };

  return (
    <div className={presentationMode ? 'space-y-4' : 'max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8'}>
      {!presentationMode && (
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Module 3 • Operating System Structures
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            How Is an Operating System Organized Internally?
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Click any kernel component, layer, or external server to inspect how it works.
          </p>
        </div>
      )}

      {/* Architecture Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'monolithic', label: 'A. Monolithic Structure' },
            { id: 'layered', label: 'B. Layered Structure' },
            { id: 'microkernel', label: 'C. Microkernel Structure' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-blue-400/50 shadow-lg'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Interactive Diagram + Explanation */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 glass-panel rounded-2xl p-5 space-y-4">
          {/* MONOLITHIC */}
          {activeTab === 'monolithic' && (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-center text-xs font-bold text-white">
                Applications (User Mode)
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-blue-400" />
              </div>
              <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/40 text-center text-xs font-semibold text-blue-200">
                System Call Interface
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-purple-400" />
              </div>
              <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-950/60 to-blue-950/60 border-2 border-purple-400/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-purple-200 tracking-wide">
                    MONOLITHIC KERNEL (Single Address Space)
                  </span>
                  <span className="text-[10px] font-mono text-emerald-300">Fast Direct Calls</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {MONO_MODULES.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMono(m)}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                        selectedMono.id === m.id
                          ? 'bg-purple-500/30 border-purple-300 text-white shadow'
                          : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-purple-400/50'
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-center text-xs font-bold text-slate-200">
                Hardware (CPU, RAM, Disk, I/O)
              </div>
            </div>
          )}

          {/* LAYERED */}
          {activeTab === 'layered' && (
            <div className="space-y-2">
              {LAYERED_ITEMS.map((item, idx) => {
                const isSelected = selectedLayer.layer === item.layer;
                return (
                  <React.Fragment key={item.layer}>
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setSelectedLayer(item)}
                      className={`w-full p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                        isSelected
                          ? 'bg-blue-600/25 border-blue-400 text-white shadow-lg'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-blue-300">
                          Layer {item.layer}
                        </span>
                        <span className="text-xs font-bold">{item.name}</span>
                      </div>
                      {isSelected && <Layers className="w-4 h-4 text-blue-300" />}
                    </motion.button>
                    {idx < LAYERED_ITEMS.length - 1 && (
                      <div className="flex justify-center">
                        <ArrowLeftRight className="w-3.5 h-3.5 text-cyan-400/70 rotate-90" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {/* MICROKERNEL */}
          {activeTab === 'microkernel' && (
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-center text-xs font-bold text-white">
                Applications (User Mode)
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-blue-400" />
              </div>
              <div className="grid sm:grid-cols-12 gap-3 items-center">
                <div className="sm:col-span-4 p-4 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 text-center">
                  <Cpu className="w-6 h-6 text-emerald-300 mx-auto mb-1" />
                  <p className="text-xs font-extrabold text-white">MICROKERNEL</p>
                  <p className="text-[10px] text-emerald-200 mt-1">
                    Minimal Core: IPC, Basic Scheduling, Low-level Memory
                  </p>
                </div>

                <div className="sm:col-span-2 flex flex-col items-center justify-center gap-1 py-2">
                  <motion.div
                    animate={{ x: [-4, 4, -4] }}
                    transition={{ repeat: Infinity, duration: 1.4 }}
                    className="flex items-center gap-1 text-cyan-300"
                  >
                    <ArrowLeftRight className="w-5 h-5" />
                  </motion.div>
                  <span className="text-[10px] font-mono text-cyan-300 text-center">
                    Message Passing (IPC)
                  </span>
                </div>

                <div className="sm:col-span-6 space-y-2">
                  <p className="text-[10px] font-mono text-slate-400 uppercase">
                    External User-Space Services (Click to inspect)
                  </p>
                  {MICRO_SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      onClick={() => setSelectedMicro(srv)}
                      className={`w-full p-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                        selectedMicro.id === srv.id
                          ? 'bg-cyan-500/20 border-cyan-400 text-white'
                          : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-cyan-500/40'
                      }`}
                    >
                      {srv.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-center text-xs font-bold text-slate-200">
                Hardware
              </div>
            </div>
          )}
        </div>

        {/* Right: Detailed Explanation + Hybrid Note */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel rounded-2xl p-5 space-y-3">
            {activeTab === 'monolithic' && (
              <>
                <h2 className="font-display text-lg font-bold text-white">
                  Monolithic Structure
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  All core OS services run together inside a single large kernel in Kernel Mode.
                  Components call each other directly, making communication blazingly fast—but a
                  single faulty driver can crash the entire system.
                </p>
                <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-400/40">
                  <p className="text-xs font-bold text-purple-200">
                    Selected: {selectedMono.name}
                  </p>
                  <p className="text-xs text-slate-200 mt-1">{selectedMono.desc}</p>
                </div>
              </>
            )}

            {activeTab === 'layered' && (
              <>
                <h2 className="font-display text-lg font-bold text-white">
                  Layered Structure
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  The OS is divided into a hierarchy of layers (0 to 5). Each layer uses services
                  only from the layer directly below it, simplifying debugging and modularity.
                </p>
                <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-400/40">
                  <p className="text-xs font-bold text-blue-200">
                    Layer {selectedLayer.layer}: {selectedLayer.name}
                  </p>
                  <p className="text-xs text-slate-200 mt-1">{selectedLayer.desc}</p>
                </div>
              </>
            )}

            {activeTab === 'microkernel' && (
              <>
                <h2 className="font-display text-lg font-bold text-white">
                  Microkernel Structure
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Moves as much as possible out of the kernel into user-space servers. Components
                  communicate via <strong className="text-cyan-300">Message Passing (IPC)</strong>,
                  giving high reliability and fault isolation.
                </p>
                <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-400/40">
                  <p className="text-xs font-bold text-cyan-200">
                    Selected: {selectedMicro.name}
                  </p>
                  <p className="text-xs text-slate-200 mt-1">{selectedMicro.desc}</p>
                </div>
              </>
            )}
          </div>

          {/* Important Hybrid Note */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/35 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-amber-200">
                Real-World Fact: Hybrid Architectures
              </p>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Actual operating systems (like Windows NT, macOS XNU, and modern Linux) rarely
                follow just one pure model. They use <strong className="text-white">Hybrid</strong>{' '}
                designs to combine Monolithic speed with Microkernel safety!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      {!presentationMode && (
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-white">
              Interactive Architecture Comparison
            </h2>
            <button
              onClick={() => setHighlightComparison(!highlightComparison)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                highlightComparison
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-blue-600 hover:bg-blue-500 border-blue-400 text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {highlightComparison ? 'Differences Highlighted ✓' : 'Compare All Three Structures'}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700 text-slate-300">
                  <th className="py-3 px-3">Feature</th>
                  <th className="py-3 px-3 text-purple-300">Monolithic</th>
                  <th className="py-3 px-3 text-blue-300">Layered</th>
                  <th className="py-3 px-3 text-emerald-300">Microkernel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {OS_STRUCTURE_COMPARISON.map((row) => (
                  <tr
                    key={row.feature}
                    className={
                      highlightComparison ? 'bg-indigo-500/5 hover:bg-indigo-500/10' : 'hover:bg-slate-900/50'
                    }
                  >
                    <td className="py-3 px-3 font-semibold text-white whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td
                      className={`py-3 px-3 ${
                        highlightComparison ? 'text-purple-200 font-medium' : 'text-slate-300'
                      }`}
                    >
                      {row.monolithic}
                    </td>
                    <td
                      className={`py-3 px-3 ${
                        highlightComparison ? 'text-blue-200 font-medium' : 'text-slate-300'
                      }`}
                    >
                      {row.layered}
                    </td>
                    <td
                      className={`py-3 px-3 ${
                        highlightComparison ? 'text-emerald-200 font-medium' : 'text-slate-300'
                      }`}
                    >
                      {row.microkernel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
