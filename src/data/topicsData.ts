import type { TopicData } from '../types/os';

export const TOPICS_DATA: TopicData[] = [
  {
    id: 'booting-process',
    title: 'Booting Process',
    shortDesc: 'How a computer wakes up from power ON, runs POST, loads the bootloader & kernel, and reaches the desktop.',
    difficulty: 'Beginner',
    icon: 'Power',
    color: 'from-blue-500 to-cyan-400',
    simulatorRoute: 'boot-simulator',
    estimatedMinutes: 8,
    step1Introduce: {
      question: 'When you press the power button on a completely off laptop, how does a lifeless piece of silicon know how to show your desktop?',
      scenario: 'Imagine a restaurant opening in the morning: first the lights & kitchen appliances are checked (POST), then the manager opens the recipe book (Bootloader), the head chef takes charge (Kernel), staff take their stations (System Services), and finally the doors open for guests (Desktop).',
    },
    step2WatchId: 'vid-boot',
    notes: {
      definition: 'Booting is the startup sequence that initializes hardware components, verifies system integrity, and loads the Operating System kernel into main memory (RAM) so the computer becomes ready for user interaction.',
      simpleEnglish: 'When you press the power button, the CPU has an empty RAM. It reads permanent instructions from a chip on the motherboard (BIOS/UEFI). Those instructions check that RAM, keyboard, and storage work (POST), find the Bootloader on the disk, and ask the Bootloader to load the OS Kernel into RAM. Once the Kernel is running, it starts background services, shows the login screen, and opens your desktop.',
      hinglish: 'Jab aap computer ka power button dabate ho, tab RAM bilkul khaali hoti hai. CPU sabse pehle motherboard ki ROM chip se BIOS/UEFI instructions padhta hai. BIOS hardware check karta hai (jise POST kehte hain), phir disk se Bootloader ko dhundhta hai. Bootloader Operating System ke main part yaani Kernel ko RAM mein load karta hai. Uske baad Kernel saare drivers aur services start karke Login screen aur Desktop dikhata hai.',
      realLifeExample: {
        en: 'Starting a car: Turning the key checks battery & engine sensors (POST), starter motor cranks the engine (Bootloader), engine runs smoothly (Kernel), AC/radio turn on (System Services), and you can now drive (Desktop).',
        hinglish: 'Jaise car start karte waqt key ghumane par pehle dashboard lights aur sensors check hote hain (POST), phir starter motor engine ko start karta hai (Bootloader), phir engine control sambhalta hai (Kernel) aur AC/music system chalte hain (Services).',
      },
      importantPoints: [
        'BIOS (Basic Input/Output System) and UEFI (Unified Extensible Firmware Interface) are stored in non-volatile ROM/Flash memory.',
        'POST stands for Power-On Self-Test — it detects hardware errors before loading the OS.',
        'Cold Booting = starting from power-off state; Warm Booting = restarting without turning off power.',
        'Common Bootloaders include GRUB (Linux), Windows Boot Manager (bootmgr), and Apple iBoot.',
      ],
      advantages: [
        'Hardware-independent startup via standardized firmware interfaces (UEFI).',
        'Early fault detection through POST prevents corrupted OS execution.',
        'Multi-boot support allows choosing between different Operating Systems.',
      ],
      disadvantages: [
        'Bootloader or MBR/GPT corruption can prevent the OS from starting.',
        'Legacy BIOS has slower initialization and 2TB disk limits compared to UEFI.',
      ],
      revisionSummary: [
        'Power ON → BIOS/UEFI → POST → Bootloader → Kernel → System Services → Login → Desktop.',
        'Kernel is loaded into RAM because CPU executes programs directly from RAM.',
        'UEFI supports GPT, Secure Boot, and faster startup than legacy BIOS.',
      ],
      examQuestions: [
        {
          q: 'Differentiate between Cold Booting and Warm Booting.',
          a: 'Cold booting starts the computer from a completely powered-off state (runs full hardware POST). Warm booting restarts the system (e.g., via Restart) while power remains on, skipping some initial electrical checks.',
        },
        {
          q: 'What is the role of the Bootloader in the booting process?',
          a: 'The bootloader is a small program located in the boot sector/EFI partition that locates the OS kernel on secondary storage and loads it into main memory (RAM), then transfers CPU control to the kernel.',
        },
      ],
    },
  },
  {
    id: 'system-calls',
    title: 'System Calls',
    shortDesc: 'How user applications safely request privileged OS services by switching from User Mode to Kernel Mode.',
    difficulty: 'Intermediate',
    icon: 'Terminal',
    color: 'from-purple-500 to-indigo-500',
    simulatorRoute: 'syscall-simulator',
    estimatedMinutes: 10,
    step1Introduce: {
      question: 'Why can’t your C program or web browser directly write bytes onto the hard disk or turn on the camera hardware?',
      scenario: 'Think of a bank vault: as a customer (User Mode), you cannot walk inside the vault and grab cash yourself. You fill out a withdrawal slip (System Call Interface) and hand it to the bank teller (Kernel Mode), who verifies your ID and accesses the vault safely.',
    },
    step2WatchId: 'vid-syscalls',
    notes: {
      definition: 'A System Call is a programmatic interface through which a user-space application requests a privileged service from the Operating System kernel.',
      simpleEnglish: 'Normal apps run in restricted User Mode so a buggy app cannot crash the whole computer. Whenever an app needs hardware access (reading a file, creating a process, sending network data), it makes a System Call. The CPU switches to privileged Kernel Mode, executes the request safely, and returns the result back to User Mode.',
      hinglish: 'Normal applications User Mode mein chalti hain jahan unhe hardware ko directly touch karne ki permission nahi hoti. Jab app ko koi file read karni ho, naya process banana ho, ya printer use karna ho, toh wo Operating System ko ek request bhejti hai — isse System Call kehte hain. Iske baad CPU User Mode se Kernel Mode mein switch karta hai, kaam safe tarike se complete karta hai, aur wapas result app ko de deta hai.',
      realLifeExample: {
        en: 'Ordering food at a restaurant: You (User App) cannot enter the kitchen (Kernel) to cook. You tell the waiter (System Call Interface), the chef (Kernel) cooks it using kitchen equipment (Hardware), and the waiter brings it back to you.',
        hinglish: 'Restaurant mein aap (User App) khud kitchen (Kernel) mein jaakar khana nahi bana sakte. Aap waiter (System Call Interface) ko order dete ho, chef (Kernel) khana banata hai, aur waiter aapko laakar deta hai.',
      },
      importantPoints: [
        'Six major categories: Process Control, File Management, Device Management, Information Maintenance, Communication, Protection.',
        'Mode bit in CPU hardware: 1 = User Mode (restricted), 0 = Kernel Mode (privileged).',
        'APIs (like Win32, POSIX, C printf) wrap system calls to make programming easier and portable.',
        'Mode switch occurs via a software interrupt / trap instruction (e.g., syscall, int 0x80).',
      ],
      advantages: [
        'Protects hardware and OS memory from malicious or buggy user applications.',
        'Provides hardware abstraction so apps work across different devices.',
        'Centralized permission and security enforcement.',
      ],
      disadvantages: [
        'Mode switching (User → Kernel → User) adds slight CPU overhead compared to normal function calls.',
      ],
      revisionSummary: [
        'App → API → System Call Interface → Trap → Kernel Mode → Hardware → Return to User Mode.',
        'Examples: fork(), exec(), open(), read(), write(), close(), ioctl(), pipe().',
      ],
      examQuestions: [
        {
          q: 'Explain the difference between an API and a System Call.',
          a: 'An API (Application Programming Interface) is a set of user-space library functions (like printf() in C) that developers call. Internally, an API function may invoke one or more low-level System Calls (like write()) to request services from the OS kernel.',
        },
        {
          q: 'List the 6 categories of System Calls with one example each.',
          a: '1. Process Control (fork/exit), 2. File Management (open/read), 3. Device Management (ioctl/read), 4. Information Maintenance (getpid/time), 5. Communication (pipe/shmget), 6. Protection (chmod/umask).',
        },
      ],
    },
  },
  {
    id: 'os-structures',
    title: 'Operating System Structures',
    shortDesc: 'Explore Monolithic, Layered, Microkernel, and Hybrid architectures and how OS components are organized.',
    difficulty: 'Intermediate',
    icon: 'Layers',
    color: 'from-emerald-500 to-teal-400',
    simulatorRoute: 'structures-simulator',
    estimatedMinutes: 9,
    step1Introduce: {
      question: 'Should all OS features live inside one giant fast engine, or be split into isolated small modules that talk via messages?',
      scenario: 'Compare a single-room workshop where every tool is within arm’s reach (fast, but one fire ruins everything) vs. a multi-floor office building with separate departments (safer and cleaner, but takes time to pass memos between floors).',
    },
    step2WatchId: 'vid-structures',
    notes: {
      definition: 'Operating System Structure defines how the internal components of an OS (process manager, memory manager, file system, drivers) are organized, layered, and communicate with each other.',
      simpleEnglish: 'An OS can be built in different ways. In a Monolithic OS, everything runs together inside one big kernel (very fast, like Linux). In a Layered OS, features are stacked in layers where each layer only talks to its neighbor. In a Microkernel, only minimal core functions stay in the kernel while file systems and drivers run outside as user services (very reliable, communicates via message passing). Most modern OSes use a Hybrid mix.',
      hinglish: 'OS ko design karne ke alag-alag tarike hote hain. Monolithic mein saare OS services ek hi bade kernel ke andar hote hain (fast hai, par ek crash sab band kar sakta hai). Layered mein OS ko floors ki tarah layers mein baanta jata hai. Microkernel mein sirf zaroori kaam kernel mein rehta hai aur baaki services bahar user space mein chalti hain jo message passing se baat karti hain. Modern OS jaise Windows aur macOS Hybrid design use karte hain.',
      realLifeExample: {
        en: 'Monolithic = One giant Swiss Army knife; Layered = A 5-story factory assembly line; Microkernel = Microservices in a city where police, fire, and post office work independently and communicate via messages.',
        hinglish: 'Monolithic ek bade joint family kitchen jaisa hai jahan sab ek sath kaam karte hain; Microkernel alag-alag specialist shops jaisa hai jo phone/message se coordinate karti hain.',
      },
      importantPoints: [
        'Monolithic Kernel: Fast direct function calls inside kernel space, but harder to maintain and low fault isolation.',
        'Layered Approach: Easy to debug and verify layer-by-layer, but careful layer ordering is required.',
        'Microkernel: High reliability and security (a driver crash does not crash the kernel), but message-passing overhead reduces raw speed.',
        'Real-world OSes (Windows NT, macOS XNU, modern Linux with loadable modules) use Hybrid architectures.',
      ],
      advantages: [
        'Monolithic: Highest throughput and minimal communication overhead.',
        'Layered: Clean modularity and easier debugging.',
        'Microkernel: Superior fault isolation, security, and extensibility.',
      ],
      disadvantages: [
        'Monolithic: A bug in a device driver can crash the entire OS (kernel panic).',
        'Layered: Performance overhead crossing multiple layers.',
        'Microkernel: Context switching and IPC message passing overhead.',
      ],
      revisionSummary: [
        'Monolithic = Speed; Layered = Modularity; Microkernel = Reliability & Fault Isolation; Hybrid = Best of all.',
      ],
      examQuestions: [
        {
          q: 'Why do modern Operating Systems use Hybrid architectures instead of pure Microkernel or pure Monolithic?',
          a: 'Pure microkernels suffer from message-passing performance overhead, while pure monolithic kernels lack fault isolation. Hybrid architectures keep performance-critical services in kernel space while isolating less critical components.',
        },
      ],
    },
  },
  {
    id: 'process-management',
    title: 'Process Management',
    shortDesc: 'Understand programs vs processes, Process Control Block (PCB), and the 5-state process lifecycle.',
    difficulty: 'Beginner',
    icon: 'Activity',
    color: 'from-pink-500 to-rose-500',
    estimatedMinutes: 7,
    step1Introduce: {
      question: 'You have 1 CPU with 4 cores, yet you are running Chrome, Spotify, VS Code, and Zoom at the exact same time. How?',
      scenario: 'Think of a chess grandmaster playing 20 opponents simultaneously: they make one move on board #1, remember the board state, move to board #2, and switch so fast everyone feels they have full attention.',
    },
    step2WatchId: 'vid-process',
    notes: {
      definition: 'A Process is a program in execution. Process Management is the OS activity of creating, scheduling, synchronizing, and terminating processes using a data structure called the Process Control Block (PCB).',
      simpleEnglish: 'A program sitting on your disk (like chrome.exe) is passive. When you double-click it, it loads into RAM and becomes an active Process. Every process moves through states: New → Ready → Running → Waiting (for I/O) → Terminated. The OS stores each process’s ID, registers, and memory info in a PCB.',
      hinglish: 'Disk par rakha program sirf ek static file hai. Jab aap usse open karte ho aur wo RAM mein run hota hai, tab wo Process banta hai. Har process 5 states se guzarta hai: New, Ready, Running, Waiting, aur Terminated. OS har process ka record ek ID card mein rakhta hai jise Process Control Block (PCB) kehte hain.',
      realLifeExample: {
        en: 'A recipe book on a shelf is a Program. Actually cooking that recipe in the kitchen is a Process. Your bookmark showing which step you are on is the PCB.',
        hinglish: 'Kitab mein likhi recipe ek Program hai. Kitchen mein us recipe ko banana Process hai, aur bookmark jo batata hai aap kis step par ho wo PCB hai.',
      },
      importantPoints: [
        '5 Process States: New, Ready, Running, Waiting/Blocked, Terminated.',
        'PCB stores Process ID (PID), Program Counter, CPU Registers, Memory limits, and Open Files.',
        'Context Switching saves the state of the current process in its PCB and loads the next process’s PCB.',
      ],
      advantages: [
        'Enables multitasking and high CPU utilization.',
        'Isolates process memory so one app cannot corrupt another.',
      ],
      disadvantages: [
        'Frequent context switching consumes CPU time without doing useful user work.',
      ],
      revisionSummary: [
        'Program (passive on disk) → Process (active in RAM).',
        'PCB = identity card of a process used during Context Switch.',
      ],
      examQuestions: [
        {
          q: 'What is a Process Control Block (PCB) and what information does it contain?',
          a: 'PCB is a kernel data structure representing a process. It contains Process State, PID, Program Counter, CPU registers, CPU scheduling info, memory-management info, and I/O status.',
        },
      ],
    },
  },
  {
    id: 'cpu-scheduling',
    title: 'CPU Scheduling',
    shortDesc: 'Learn how FCFS, SJF, Priority, and Round Robin algorithms decide which process gets the CPU next.',
    difficulty: 'Intermediate',
    icon: 'Gauge',
    color: 'from-amber-500 to-orange-500',
    estimatedMinutes: 9,
    step1Introduce: {
      question: 'If 10 processes are waiting in the Ready Queue, who decides who gets the CPU first—and for how long?',
      scenario: 'Like a hospital emergency room + clinic: critical patients go first (Priority), quick checkups finish fast (SJF), or everyone gets 5 minutes in turn (Round Robin).',
    },
    step2WatchId: 'vid-scheduling',
    notes: {
      definition: 'CPU Scheduling is the mechanism by which the OS selects one process from the Ready Queue to allocate the CPU, aiming to maximize throughput and minimize waiting and response times.',
      simpleEnglish: 'When multiple processes are ready to run, the CPU scheduler picks one. FCFS runs whoever arrived first. SJF runs the shortest job first. Priority runs the most important task first. Round Robin gives every process a small fixed time slice (quantum) in a circle so no app freezes.',
      hinglish: 'Jab bahut saare processes Ready Queue mein wait kar rahe hote hain, toh CPU Scheduler decide karta hai ki pehle kaun chalega. FCFS mein jo pehle aaya wo pehle chalta hai. SJF mein sabse chhota kaam pehle hota hai. Round Robin mein har process ko barabar time slice (quantum) milta hai taaki koi hang na ho.',
      realLifeExample: {
        en: 'Round Robin is like a teacher giving every student 2 minutes to ask a question in turn, rather than letting one student talk for an hour.',
        hinglish: 'Round Robin bilkul waise hai jaise ek counter par har customer ko 2 minute ka time mile aur baaki kaam next turn mein ho.',
      },
      importantPoints: [
        'Preemptive vs Non-Preemptive scheduling.',
        'Metrics: CPU Utilization, Throughput, Turnaround Time, Waiting Time, Response Time.',
        'Convoy Effect occurs in FCFS when short processes wait behind one very long process.',
        'Starvation in Priority Scheduling is solved by Aging (gradually increasing priority of waiting processes).',
      ],
      advantages: [
        'Maximizes CPU utilization and provides responsive multitasking.',
      ],
      disadvantages: [
        'Poorly chosen time quantum in Round Robin increases context switch overhead or degrades to FCFS.',
      ],
      revisionSummary: [
        'FCFS (simple, convoy effect) | SJF (optimal avg wait) | Round Robin (fair, time-sharing) | Priority (needs Aging).',
      ],
      examQuestions: [
        {
          q: 'What is the Convoy Effect in FCFS scheduling?',
          a: 'When several short I/O-bound processes get stuck waiting behind one long CPU-bound process in FCFS, causing low CPU and device utilization.',
        },
      ],
    },
  },
  {
    id: 'memory-management',
    title: 'Memory Management',
    shortDesc: 'Master RAM allocation, Paging, Segmentation, Virtual Memory, and Page Replacement.',
    difficulty: 'Advanced',
    icon: 'HardDrive',
    color: 'from-violet-500 to-purple-600',
    estimatedMinutes: 10,
    step1Introduce: {
      question: 'How can a game requiring 16 GB of memory run smoothly on a laptop that only has 8 GB of physical RAM?',
      scenario: 'Think of a small study desk (RAM) and a huge bookshelf (Disk): you keep only the pages you are currently reading on the desk, and swap pages with the bookshelf as needed (Virtual Memory).',
    },
    step2WatchId: 'vid-memory',
    notes: {
      definition: 'Memory Management is the OS function that allocates, tracks, and protects main memory (RAM) among competing processes, using techniques like Paging and Virtual Memory.',
      simpleEnglish: 'RAM is fast but limited. Paging divides a process into fixed-size Pages and RAM into Frames, so a process doesn’t need one big contiguous block. Virtual Memory uses disk space as an extension of RAM, loading only active pages and swapping others when needed.',
      hinglish: 'RAM fast hoti hai par limited hoti hai. Paging mein process ko chhote fixed-size Pages mein aur RAM ko Frames mein divide kiya jata hai, taaki memory waste na ho. Virtual Memory disk ke ek hisse ko extra RAM ki tarah use karta hai, jisse bade programs bhi kam RAM mein chal sakte hain.',
      realLifeExample: {
        en: 'Keeping only the active chapter of a book on your desk (RAM) while the rest of the library stays on shelves (Disk).',
        hinglish: 'Study table par sirf wahi pages rakhna jo abhi padh rahe ho, aur baaki pages shelf par rakhna.',
      },
      importantPoints: [
        'Logical Address (generated by CPU) is translated to Physical Address (in RAM) by the MMU (Memory Management Unit).',
        'Internal Fragmentation occurs in fixed-size partitions; External Fragmentation occurs in variable contiguous allocation.',
        'Paging eliminates external fragmentation.',
        'Page Fault happens when a needed page is not in RAM; Page Replacement algorithms (FIFO, LRU, Optimal) pick a victim page.',
      ],
      advantages: [
        'Allows running programs larger than physical RAM.',
        'Provides memory protection and sharing between processes.',
      ],
      disadvantages: [
        'Excessive paging (Thrashing) can severely slow down the system.',
      ],
      revisionSummary: [
        'MMU translates Logical → Physical address | Paging = Pages + Frames | Page Fault triggers swap-in.',
      ],
      examQuestions: [
        {
          q: 'What is Thrashing in Virtual Memory?',
          a: 'Thrashing occurs when a system spends more time swapping pages between RAM and disk (handling page faults) than executing actual instructions, causing CPU utilization to plummet.',
        },
      ],
    },
  },
  {
    id: 'file-management',
    title: 'File Management',
    shortDesc: 'Explore file attributes, directory structures, allocation methods (contiguous, linked, indexed), and permissions.',
    difficulty: 'Beginner',
    icon: 'FolderOpen',
    color: 'from-sky-500 to-blue-600',
    estimatedMinutes: 7,
    step1Introduce: {
      question: 'Your SSD only understands raw blocks of 0s and 1s. How do you see neat folders, filenames, and PDFs?',
      scenario: 'A library without a catalog is just a pile of paper. The File System is the librarian that labels, shelves, tracks locations, and checks who is allowed to borrow each book.',
    },
    step2WatchId: 'vid-syscalls',
    notes: {
      definition: 'File Management is the OS subsystem that organizes data into named files and hierarchical directories, managing storage allocation, access permissions, and metadata.',
      simpleEnglish: 'A File System turns raw disk blocks into named files and folders. It keeps metadata (size, type, permissions, timestamps) and tracks which disk blocks belong to which file using Contiguous, Linked, or Indexed (inode) allocation.',
      hinglish: 'Storage disk mein sirf raw blocks hote hain. File System unhe readable Files aur Folders mein organize karta hai. Yeh file ka size, permissions, aur location track karta hai using Contiguous, Linked, ya Indexed allocation.',
      realLifeExample: {
        en: 'Indexed allocation is like a book’s Table of Contents (inode) pointing directly to the page number of every chapter.',
        hinglish: 'Indexed allocation book ke Index page jaisa hai jo batata hai kaunsa chapter kis page par hai.',
      },
      importantPoints: [
        'File operations: create, open, read, write, seek, delete, truncate.',
        'Allocation methods: Contiguous (fast sequential, external fragmentation), Linked (no external frag, slow random access), Indexed (fast random access via index block).',
        'Access permissions: Read (r), Write (w), Execute (x).',
      ],
      advantages: [
        'Easy human-readable organization and persistent data storage.',
      ],
      disadvantages: [
        'Contiguous allocation suffers from fragmentation; linked allocation has pointer overhead.',
      ],
      revisionSummary: [
        'Files + Directories + Allocation (Contiguous / Linked / Indexed) + Permissions (rwx).',
      ],
      examQuestions: [
        {
          q: 'Compare Contiguous, Linked, and Indexed file allocation.',
          a: 'Contiguous gives fast access but causes external fragmentation; Linked avoids external fragmentation but only supports sequential access efficiently; Indexed uses an index block (inode) to support fast direct access.',
        },
      ],
    },
  },
  {
    id: 'disk-scheduling',
    title: 'Disk Scheduling',
    shortDesc: 'Understand seek time optimization using FCFS, SSTF, SCAN (Elevator), and C-SCAN algorithms.',
    difficulty: 'Intermediate',
    icon: 'Disc',
    color: 'from-rose-500 to-orange-500',
    estimatedMinutes: 8,
    step1Introduce: {
      question: 'When 8 apps ask to read different tracks on a spinning hard drive, how should the read/write head move to waste the least time?',
      scenario: 'Imagine an elevator in a 200-floor building: instead of jumping wildly from floor 10 to 190 to 15, it sweeps smoothly up and down (SCAN / Elevator algorithm).',
    },
    step2WatchId: 'vid-scheduling',
    notes: {
      definition: 'Disk Scheduling determines the order in which pending disk I/O requests are serviced to minimize head movement (seek time) and maximize disk throughput.',
      simpleEnglish: 'Moving a mechanical disk arm takes milliseconds—much slower than CPU speed. Disk scheduling orders requests smartly: FCFS serves in arrival order, SSTF picks the closest track next, and SCAN sweeps across the disk like an elevator.',
      hinglish: 'Hard disk mein read/write head ko move karne mein time lagta hai (seek time). Disk Scheduling algorithms (FCFS, SSTF, SCAN, C-SCAN) head movement ko kam karke disk ko fast banate hain. SCAN algorithm bilkul lift (elevator) ki tarah ek direction mein saari requests serve karta hai.',
      realLifeExample: {
        en: 'SCAN algorithm = An elevator going up serving all floors on the way, then reversing down.',
        hinglish: 'SCAN algorithm ek building ki lift jaisa hai jo upar jaate waqt saare floors cover karti hai aur phir neeche aati hai.',
      },
      importantPoints: [
        'Disk Access Time = Seek Time + Rotational Latency + Transfer Time.',
        'FCFS: Fair, no starvation, high seek time.',
        'SSTF: Shortest Seek Time First, low seek time, risk of starvation.',
        'SCAN (Elevator) & C-SCAN: Uniform wait time and low seek overhead.',
      ],
      advantages: [
        'Significantly reduces total head movement and average I/O response time.',
      ],
      disadvantages: [
        'SSTF can starve far-away tracks; SCAN treats outer tracks differently unless C-SCAN is used.',
      ],
      revisionSummary: [
        'Goal: Minimize Seek Time | FCFS | SSTF | SCAN (Elevator) | C-SCAN.',
      ],
      examQuestions: [
        {
          q: 'Why is SCAN called the Elevator Algorithm?',
          a: 'Because the disk arm starts at one end and moves toward the other end servicing all requests along the way, then reverses direction—just like an elevator.',
        },
      ],
    },
  },
];
