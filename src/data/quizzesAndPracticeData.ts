import type { QuizQuestion } from '../types/os';

export interface AnimatedLesson {
  id: string;
  title: string;
  durationSec: number;
  relatedTopicId: string;
  shortExplanation: string;
  keyTakeaway: string;
  visualType:
    | 'what-is-os'
    | 'boot'
    | 'kernel'
    | 'syscalls'
    | 'modes'
    | 'structures'
    | 'process'
    | 'scheduling'
    | 'memory';
  scenes: {
    timeLabel: string;
    caption: string;
    highlight: string;
  }[];
}

export const ANIMATED_LESSONS: AnimatedLesson[] = [
  {
    id: 'vid-os',
    title: 'What is an Operating System?',
    durationSec: 40,
    relatedTopicId: 'booting-process',
    shortExplanation: 'An Operating System is the bridge between you (and your apps) and raw computer hardware.',
    keyTakeaway: 'Without an OS, applications would have to manually control every CPU wire, RAM address, and disk sector.',
    visualType: 'what-is-os',
    scenes: [
      { timeLabel: '0:00', caption: 'Users & Applications sit at the top layer.', highlight: 'Applications' },
      { timeLabel: '0:12', caption: 'Hardware (CPU, RAM, Disk) sits at the bottom.', highlight: 'Hardware' },
      { timeLabel: '0:24', caption: 'The OS acts as a resource manager and translator between them.', highlight: 'OS Bridge' },
      { timeLabel: '0:34', caption: 'Result: Safe multitasking, easy files, and smooth UI!', highlight: 'System Harmony' },
    ],
  },
  {
    id: 'vid-boot',
    title: 'How a Computer Boots',
    durationSec: 48,
    relatedTopicId: 'booting-process',
    shortExplanation: 'Follow electricity from pressing the Power button through POST, Bootloader, Kernel, and Desktop.',
    keyTakeaway: 'Booting gradually loads intelligence: ROM Firmware → Bootloader → Kernel in RAM → User Desktop.',
    visualType: 'boot',
    scenes: [
      { timeLabel: '0:00', caption: 'Power ON triggers BIOS/UEFI firmware to run POST hardware checks.', highlight: 'POST' },
      { timeLabel: '0:14', caption: 'Bootloader locates the OS Kernel on disk and loads it into RAM.', highlight: 'Bootloader' },
      { timeLabel: '0:28', caption: 'Kernel initializes memory, processes, drivers, and background services.', highlight: 'Kernel' },
      { timeLabel: '0:40', caption: 'Login Manager verifies the user and opens the Desktop!', highlight: 'Desktop' },
    ],
  },
  {
    id: 'vid-kernel',
    title: 'What is a Kernel?',
    durationSec: 36,
    relatedTopicId: 'os-structures',
    shortExplanation: 'The Kernel is the permanent core of the OS that stays in RAM and controls CPU, RAM, and I/O.',
    keyTakeaway: 'The Kernel runs in privileged mode and orchestrates every hardware interaction.',
    visualType: 'kernel',
    scenes: [
      { timeLabel: '0:00', caption: 'The Kernel sits at the center of the Operating System.', highlight: 'Kernel Core' },
      { timeLabel: '0:12', caption: 'It manages CPU scheduling & Process Control Blocks.', highlight: 'CPU & Processes' },
      { timeLabel: '0:24', caption: 'It allocates RAM pages and talks to Device Drivers.', highlight: 'RAM & Drivers' },
    ],
  },
  {
    id: 'vid-syscalls',
    title: 'What are System Calls?',
    durationSec: 44,
    relatedTopicId: 'system-calls',
    shortExplanation: 'See how an application safely asks the Kernel to read a file or create a process.',
    keyTakeaway: 'System calls are the only legal doorway from User Mode into Kernel Mode.',
    visualType: 'syscalls',
    scenes: [
      { timeLabel: '0:00', caption: 'App wants to read a file in User Mode.', highlight: 'User App' },
      { timeLabel: '0:12', caption: 'Request passes through System Call Interface via a Trap.', highlight: 'Interface' },
      { timeLabel: '0:24', caption: 'Kernel verifies permissions and accesses disk hardware.', highlight: 'Kernel' },
      { timeLabel: '0:36', caption: 'Data returns safely to the app in User Mode.', highlight: 'Return' },
    ],
  },
  {
    id: 'vid-modes',
    title: 'User Mode vs Kernel Mode',
    durationSec: 36,
    relatedTopicId: 'system-calls',
    shortExplanation: 'Learn how the CPU Mode Bit (1 vs 0) protects your computer from buggy or malicious apps.',
    keyTakeaway: 'Mode Bit = 1 restricts hardware access; Mode Bit = 0 grants full privileged hardware control.',
    visualType: 'modes',
    scenes: [
      { timeLabel: '0:00', caption: 'User Mode (Bit = 1): Apps run in a sandboxed, safe space.', highlight: 'User Mode' },
      { timeLabel: '0:14', caption: 'Trap instruction flips Mode Bit to 0 (Kernel Mode).', highlight: 'Mode Switch' },
      { timeLabel: '0:26', caption: 'Kernel Mode executes hardware instructions, then flips bit back to 1.', highlight: 'Kernel Mode' },
    ],
  },
  {
    id: 'vid-structures',
    title: 'Monolithic vs Layered Architecture',
    durationSec: 42,
    relatedTopicId: 'os-structures',
    shortExplanation: 'Compare one giant fast kernel (Monolithic) with clean stacked abstractions (Layered).',
    keyTakeaway: 'Monolithic maximizes speed; Layered maximizes modularity; Microkernel maximizes fault isolation.',
    visualType: 'structures',
    scenes: [
      { timeLabel: '0:00', caption: 'Monolithic: All OS services share one kernel address space.', highlight: 'Monolithic' },
      { timeLabel: '0:15', caption: 'Layered: Layer N only communicates with Layer N-1.', highlight: 'Layered' },
      { timeLabel: '0:30', caption: 'Microkernel: Services run outside and use message passing.', highlight: 'Microkernel' },
    ],
  },
  {
    id: 'vid-process',
    title: 'Process Management',
    durationSec: 40,
    relatedTopicId: 'process-management',
    shortExplanation: 'Watch a process move through New, Ready, Running, Waiting, and Terminated states.',
    keyTakeaway: 'The OS switches between processes rapidly using each process’s PCB.',
    visualType: 'process',
    scenes: [
      { timeLabel: '0:00', caption: 'New process is created and placed in the Ready Queue.', highlight: 'Ready' },
      { timeLabel: '0:14', caption: 'CPU Scheduler dispatches it to Running state.', highlight: 'Running' },
      { timeLabel: '0:26', caption: 'If it needs Disk I/O, it moves to Waiting, then back to Ready.', highlight: 'Waiting' },
    ],
  },
  {
    id: 'vid-scheduling',
    title: 'CPU Scheduling',
    durationSec: 40,
    relatedTopicId: 'cpu-scheduling',
    shortExplanation: 'Visualize Round Robin time slicing vs First-Come-First-Served execution.',
    keyTakeaway: 'Round Robin keeps interactive apps responsive by giving every process a small time quantum.',
    visualType: 'scheduling',
    scenes: [
      { timeLabel: '0:00', caption: 'Processes P1, P2, P3 wait in the Ready Queue.', highlight: 'Queue' },
      { timeLabel: '0:14', caption: 'P1 runs for 1 quantum, then preempts to the back of the queue.', highlight: 'Time Slice' },
      { timeLabel: '0:28', caption: 'P2 and P3 get fair turns—zero UI freeze!', highlight: 'Fairness' },
    ],
  },
  {
    id: 'vid-memory',
    title: 'Memory Management',
    durationSec: 42,
    relatedTopicId: 'memory-management',
    shortExplanation: 'See how Paging splits programs into Pages and maps them into non-contiguous RAM Frames.',
    keyTakeaway: 'Paging eliminates external fragmentation and enables Virtual Memory.',
    visualType: 'memory',
    scenes: [
      { timeLabel: '0:00', caption: 'Logical memory is split into equal-sized Pages.', highlight: 'Pages' },
      { timeLabel: '0:15', caption: 'Page Table + MMU maps Pages to any free RAM Frame.', highlight: 'MMU' },
      { timeLabel: '0:30', caption: 'Unused pages stay on disk until needed (Virtual Memory).', highlight: 'Virtual Memory' },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Booting Process
  {
    id: 'q-boot-1',
    topicId: 'booting-process',
    difficulty: 'Beginner',
    format: 'mcq',
    question: 'Which program runs immediately after power is turned ON to test CPU, RAM, and hardware?',
    options: ['Desktop Environment', 'BIOS / UEFI (POST)', 'File Manager', 'Text Editor'],
    correctIndex: 1,
    explanation: 'BIOS/UEFI stored in motherboard firmware runs POST (Power-On Self-Test) right after power ON.',
  },
  {
    id: 'q-boot-2',
    topicId: 'booting-process',
    difficulty: 'Beginner',
    format: 'sequence',
    question: 'Which is the correct order of the first four boot stages?',
    options: [
      'Bootloader → POST → Kernel → Services',
      'Power ON & POST → Bootloader → Kernel → System Services',
      'Kernel → Power ON → Login → Bootloader',
      'System Services → BIOS → Desktop → Kernel',
    ],
    correctIndex: 1,
    explanation: 'First Power ON & POST verify hardware, then Bootloader loads the Kernel, which then starts System Services.',
  },
  {
    id: 'q-boot-3',
    topicId: 'booting-process',
    difficulty: 'Intermediate',
    format: 'tf',
    question: 'True or False: The Bootloader permanently stays in ROM and executes applications directly.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False! The Bootloader lives on the disk/EFI partition, loads the OS Kernel into RAM, and hands over control.',
  },
  // System Calls
  {
    id: 'q-sys-1',
    topicId: 'system-calls',
    difficulty: 'Beginner',
    format: 'mcq',
    question: 'Why must a user application use a System Call to read a file from disk?',
    options: [
      'To make the code look longer',
      'Because User Mode apps cannot directly access privileged hardware',
      'Because RAM cannot store text files',
      'Because keyboards require Kernel Mode to type',
    ],
    correctIndex: 1,
    explanation: 'Apps run in restricted User Mode. Only the Kernel in Kernel Mode can safely access hardware like disks.',
  },
  {
    id: 'q-sys-2',
    topicId: 'system-calls',
    difficulty: 'Intermediate',
    format: 'diagram',
    question: 'In the System Call flow [User App → ? → Kernel → Hardware], what sits at the "?"',
    diagramHint: 'User Application ↓ [ ? ] ↓ Kernel ↓ Hardware',
    options: ['Desktop Wallpaper', 'System Call Interface', 'Web Browser', 'BIOS Chip'],
    correctIndex: 1,
    explanation: 'The System Call Interface intercepts the request, looks up the system call table, and triggers a mode switch to the Kernel.',
  },
  {
    id: 'q-sys-3',
    topicId: 'system-calls',
    difficulty: 'Advanced',
    format: 'match',
    question: 'Which System Call category does `fork()` and `exit()` belong to?',
    options: ['File Management', 'Device Management', 'Process Control', 'Protection'],
    correctIndex: 2,
    explanation: 'fork() creates a process and exit() terminates a process—both belong to Process Control.',
  },
  // OS Structures
  {
    id: 'q-str-1',
    topicId: 'os-structures',
    difficulty: 'Beginner',
    format: 'mcq',
    question: 'In which OS structure do all core services (File System, Drivers, Memory) run inside one single kernel?',
    options: ['Microkernel', 'Monolithic Kernel', 'Pure Layered', 'Client-Only'],
    correctIndex: 1,
    explanation: 'A Monolithic Kernel places all core OS services inside one large kernel address space.',
  },
  {
    id: 'q-str-2',
    topicId: 'os-structures',
    difficulty: 'Intermediate',
    format: 'diagram',
    question: 'Identify the architecture where external services communicate with a tiny core via Message Passing (IPC):',
    diagramHint: 'Apps ↓ [Tiny Core] ↔ Message Passing ↔ [External File System / Drivers]',
    options: ['Monolithic Structure', 'Microkernel Structure', 'Batch Structure', 'Simple MS-DOS'],
    correctIndex: 1,
    explanation: 'Microkernels keep only minimal services in the kernel and run file systems/drivers as external servers using IPC.',
  },
  {
    id: 'q-str-3',
    topicId: 'os-structures',
    difficulty: 'Advanced',
    format: 'tf',
    question: 'True or False: Windows NT and macOS XNU are purely Monolithic with zero Microkernel concepts.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False! Modern OSes like Windows NT and macOS XNU use Hybrid architectures combining monolithic speed with microkernel modularity.',
  },
  // Process Management
  {
    id: 'q-proc-1',
    topicId: 'process-management',
    difficulty: 'Beginner',
    format: 'mcq',
    question: 'Which data structure stores a process’s PID, Program Counter, Registers, and State?',
    options: ['FAT Table', 'Process Control Block (PCB)', 'Boot Sector', 'BIOS ROM'],
    correctIndex: 1,
    explanation: 'The PCB (Process Control Block) acts as the identity card and state snapshot of each process.',
  },
  {
    id: 'q-proc-2',
    topicId: 'process-management',
    difficulty: 'Intermediate',
    format: 'mcq',
    question: 'When a Running process requests a slow Disk read, which state does it move to?',
    options: ['New', 'Waiting / Blocked', 'Terminated', 'BIOS'],
    correctIndex: 1,
    explanation: 'While waiting for an I/O event to complete, a process moves to the Waiting (Blocked) state so other processes can use the CPU.',
  },
  // CPU Scheduling
  {
    id: 'q-cpu-1',
    topicId: 'cpu-scheduling',
    difficulty: 'Beginner',
    format: 'mcq',
    question: 'Which scheduling algorithm gives every process a fixed small time quantum in circular order?',
    options: ['FCFS', 'Shortest Job First', 'Round Robin', 'LIFO'],
    correctIndex: 2,
    explanation: 'Round Robin cycles through the Ready Queue giving each process a fixed time quantum.',
  },
  {
    id: 'q-cpu-2',
    topicId: 'cpu-scheduling',
    difficulty: 'Advanced',
    format: 'mcq',
    question: 'How does an OS prevent Starvation in Priority Scheduling?',
    options: ['Convoy Effect', 'Aging', 'Thrashing', 'POST'],
    correctIndex: 1,
    explanation: 'Aging gradually increases the priority of processes that have been waiting in the ready queue for a long time.',
  },
  // Memory Management
  {
    id: 'q-mem-1',
    topicId: 'memory-management',
    difficulty: 'Intermediate',
    format: 'mcq',
    question: 'Which hardware unit translates Logical Addresses into Physical RAM Addresses?',
    options: ['ALU', 'MMU (Memory Management Unit)', 'BIOS', 'SATA Controller'],
    correctIndex: 1,
    explanation: 'The MMU maps CPU-generated logical addresses to physical RAM addresses at runtime.',
  },
  {
    id: 'q-mem-2',
    topicId: 'memory-management',
    difficulty: 'Advanced',
    format: 'tf',
    question: 'True or False: Paging completely eliminates External Fragmentation.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'True! Because any free fixed-size Frame can hold any Page, external fragmentation is eliminated.',
  },
  // File & Disk Management
  {
    id: 'q-file-1',
    topicId: 'file-management',
    difficulty: 'Beginner',
    format: 'mcq',
    question: 'Which file allocation method uses an index block (like an inode) to store pointers to all file blocks?',
    options: ['Contiguous Allocation', 'Linked Allocation', 'Indexed Allocation', 'Random Allocation'],
    correctIndex: 2,
    explanation: 'Indexed Allocation keeps all block pointers together in one index block, supporting fast direct access.',
  },
  {
    id: 'q-disk-1',
    topicId: 'disk-scheduling',
    difficulty: 'Intermediate',
    format: 'mcq',
    question: 'Which Disk Scheduling algorithm is also known as the "Elevator Algorithm"?',
    options: ['FCFS', 'SSTF', 'SCAN', 'FIFO'],
    correctIndex: 2,
    explanation: 'SCAN sweeps the disk head from one end to the other and back, just like an elevator.',
  },
];

export const BOOT_ORDER_ITEMS = [
  { id: 'b1', label: '1. Power ON & BIOS/UEFI POST Check', order: 1 },
  { id: 'b2', label: '2. Bootloader Loads Kernel into RAM', order: 2 },
  { id: 'b3', label: '3. Kernel Initializes Drivers & Memory', order: 3 },
  { id: 'b4', label: '4. System Services (Network, Audio) Start', order: 4 },
  { id: 'b5', label: '5. Login Manager Authenticates User', order: 5 },
  { id: 'b6', label: '6. Desktop Environment & Apps Ready', order: 6 },
];

export const COMPONENT_MATCH_ITEMS = [
  { id: 'c1', component: 'Kernel', responsibility: 'Core of OS managing CPU, RAM, and hardware' },
  { id: 'c2', component: 'Bootloader', responsibility: 'Locates OS Kernel on disk and loads it into RAM' },
  { id: 'c3', component: 'BIOS / UEFI', responsibility: 'Runs POST hardware check right after power ON' },
  { id: 'c4', component: 'PCB', responsibility: 'Stores PID, registers, and state of a running process' },
];

export const MODE_CLASSIFY_ITEMS = [
  { id: 'm1', operation: 'Typing text inside a Notepad window', mode: 'User Mode' as const, reason: 'Standard GUI editing uses user-space memory only.' },
  { id: 'm2', operation: 'Writing raw blocks directly to an SSD sector', mode: 'Kernel Mode' as const, reason: 'Direct hardware I/O requires privileged Kernel Mode.' },
  { id: 'm3', operation: 'Modifying the CPU Page Table for virtual memory', mode: 'Kernel Mode' as const, reason: 'Memory protection tables can only be altered by the Kernel.' },
  { id: 'm4', operation: 'Calculating 2 + 2 inside a Python script', mode: 'User Mode' as const, reason: 'Pure arithmetic runs safely in User Mode.' },
];

export const SYSCALL_MATCH_ITEMS = [
  { id: 's1', category: 'Process Control', example: 'fork(), exec(), exit()' },
  { id: 's2', category: 'File Management', example: 'open(), read(), write(), close()' },
  { id: 's3', category: 'Communication (IPC)', example: 'pipe(), shmget(), send()' },
  { id: 's4', category: 'Protection', example: 'chmod(), umask(), chown()' },
];
