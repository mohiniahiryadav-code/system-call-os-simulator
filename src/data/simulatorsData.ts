export interface BootStageData {
  stage: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  simpleExplanation: string;
  hinglishExplanation: string;
  technicalExplanation: string;
  realLifeAnalogy: string;
  whyImportant: string;
  whatHappensInternally: string[];
  highlightedComponent: string;
}

export const BOOT_STAGES: BootStageData[] = [
  {
    stage: 1,
    title: 'Power On & Firmware Initialization',
    shortTitle: 'Power & POST',
    subtitle: 'BIOS / UEFI wakes up and tests hardware',
    simpleExplanation:
      'When you press the power button, electricity reaches the motherboard. A permanent built-in program called BIOS/UEFI wakes up and runs a quick health check (POST) on your CPU, RAM, and keyboard to make sure nothing is broken.',
    hinglishExplanation:
      'Power button dabate hi motherboard mein current aata hai. ROM chip mein rakha BIOS/UEFI program sabse pehle jaagta hai aur POST (Power-On Self-Test) chalakar CPU, RAM aur devices ko check karta hai.',
    technicalExplanation:
      'The Power Supply Unit (PSU) sends a Power Good signal to the motherboard. The CPU resets its instruction pointer to the reset vector (e.g., 0xFFFFFFF0) mapped to non-volatile SPI Flash holding BIOS/UEFI firmware, which initializes chipset registers and executes POST.',
    realLifeAnalogy:
      'Like a pilot running a pre-flight cockpit checklist before starting the airplane engines.',
    whyImportant:
      'If RAM or CPU has a critical hardware fault, POST catches it immediately with beep codes or screen alerts before corrupted data can damage your disk.',
    whatHappensInternally: [
      'PSU stabilizes voltage and asserts POWER_GOOD signal.',
      'CPU jumps to Reset Vector in Firmware ROM (BIOS/UEFI).',
      'POST checks CPU registers, RAM integrity, GPU, and storage controllers.',
      'Firmware scans configured boot order (NVMe/SSD/USB) for a valid bootable signature.',
    ],
    highlightedComponent: 'CPU + Motherboard + BIOS/UEFI',
  },
  {
    stage: 2,
    title: 'Bootloader',
    shortTitle: 'Bootloader',
    subtitle: 'Locating & loading the OS Kernel into RAM',
    simpleExplanation:
      'Firmware does not know how to run a full Operating System. So it hands control to a small helper program called the Bootloader (like GRUB or Windows Boot Manager), which finds the OS Kernel on your SSD/disk and loads it into RAM.',
    hinglishExplanation:
      'BIOS ko poora OS chalana nahi aata. Isliye wo control ek chhote program "Bootloader" ko deta hai. Bootloader hard disk/SSD se OS Kernel ko dhundhta hai aur usse RAM mein load karta hai.',
    technicalExplanation:
      'UEFI reads the EFI System Partition (ESP) and executes the signed bootloader binary (e.g., bootx64.efi or grubx64.efi). The bootloader parses its configuration, displays OS selection if multi-booting, reads the kernel image (e.g., vmlinuz) and initial RAM disk (initrd/initramfs) into physical memory, and jumps to the kernel entry point.',
    realLifeAnalogy:
      'Like a valet who brings your car out of the garage and hands you the keys so you can drive.',
    whyImportant:
      'Without a bootloader, the hardware firmware would never know where the Operating System files live on the storage drive or how to load them.',
    whatHappensInternally: [
      'BIOS/UEFI transfers CPU execution to Bootloader (MBR or EFI partition).',
      'Bootloader initializes minimal disk read routines.',
      'OS Kernel image & initramfs are copied from Disk into RAM.',
      'CPU jumps to the Kernel start address, transferring full control.',
    ],
    highlightedComponent: 'Bootloader → RAM',
  },
  {
    stage: 3,
    title: 'Kernel Initialization',
    shortTitle: 'Kernel Init',
    subtitle: 'The core of the OS takes control of hardware',
    simpleExplanation:
      'Now the Kernel—the brain of the Operating System—is alive in RAM! It sets up memory management, prepares the process scheduler, and loads device drivers so the OS can talk to your screen, mouse, Wi-Fi, and disk.',
    hinglishExplanation:
      'Ab OS ka main brain yani Kernel RAM mein aa chuka hai! Kernel memory management set karta hai, process manager start karta hai, aur device drivers load karta hai taaki OS hardware se baat kar sake.',
    technicalExplanation:
      'The kernel decompresses itself if needed, switches CPU into protected/long mode with paging enabled, initializes interrupt descriptor tables (IDT), sets up kernel heap/slab allocators, mounts the root filesystem, and probes hardware buses (PCIe/USB) to load device drivers.',
    realLifeAnalogy:
      'Like a head chef entering the kitchen, assigning stations to every cook, and turning on all stoves.',
    whyImportant:
      'The Kernel is the single authority that manages CPU, RAM, and hardware safely. Nothing else can run without the Kernel initializing these subsystems.',
    whatHappensInternally: [
      'Kernel enables Virtual Memory / Paging and Interrupts.',
      'Process Manager creates the very first process (PID 1: init / systemd / smss.exe).',
      'Device Drivers bind to storage, display, keyboard, and network hardware.',
      'Root filesystem is mounted in read-write mode.',
    ],
    highlightedComponent: 'Central Kernel & Drivers',
  },
  {
    stage: 4,
    title: 'System Services Initialization',
    shortTitle: 'System Services',
    subtitle: 'Background daemons & system environment startup',
    simpleExplanation:
      'With the Kernel ready, the OS starts essential background services—like networking, audio, power management, security firewall, and print spooling—so everything works smoothly behind the scenes.',
    hinglishExplanation:
      'Kernel ready hone ke baad, OS zaroori background services (daemons) start karta hai—jaise Wi-Fi/Network, Audio, Firewall, aur Display service—taaki system poori tarah kaam karne ke liye taiyar ho.',
    technicalExplanation:
      'PID 1 (systemd on Linux, Service Control Manager on Windows, launchd on macOS) parses service unit dependencies and spawns background daemons in parallel: networking stack, D-Bus/IPC, audio server, logging daemon, and display server (Wayland/X11/DWM).',
    realLifeAnalogy:
      'Like a hotel turning on electricity, water supply, Wi-Fi, and reception desk before guests check in.',
    whyImportant:
      'Background services handle critical tasks like internet connectivity, sound, and security without requiring the user to start them manually.',
    whatHappensInternally: [
      'PID 1 launches Network Manager, Audio Daemon, and Security/Firewall services.',
      'Display Server initializes graphics pipeline.',
      'Services transition from "Initializing" to "Running" state.',
      'OS prepares to launch the user login interface.',
    ],
    highlightedComponent: 'Background Daemons & Services',
  },
  {
    stage: 5,
    title: 'Login Manager',
    shortTitle: 'Login Manager',
    subtitle: 'User authentication & session preparation',
    simpleExplanation:
      'The OS displays a login screen asking who you are. Once you enter your username/password, it verifies your identity and loads your personal settings, permissions, and desktop preferences.',
    hinglishExplanation:
      'Ab screen par Login screen aati hai. Jab aap apna username aur password dalte ho, toh Login Manager aapki identity check karta hai aur aapke personal settings ke sath user session start karta hai.',
    technicalExplanation:
      'The Display Manager (e.g., GDM, LightDM, Winlogon) presents a secure credential prompt. Upon verification via PAM/SAM, it creates a user session with the user’s UID/GID, sets environment variables ($HOME, $PATH), and drops root privileges to user-level.',
    realLifeAnalogy:
      'Like swiping your ID card at an office entrance to unlock your personal workspace.',
    whyImportant:
      'Authentication protects personal files and ensures multiple users on the same computer cannot access each other’s private data.',
    whatHappensInternally: [
      'Display Manager renders interactive login UI.',
      'Student/User enters credentials (simulated in this lab).',
      'OS verifies user profile and allocates UID/session token.',
      'Personal environment variables and startup scripts are loaded.',
    ],
    highlightedComponent: 'Authentication & Session Manager',
  },
  {
    stage: 6,
    title: 'Desktop Environment',
    shortTitle: 'Desktop Ready',
    subtitle: 'Graphical interface & applications ready for use',
    simpleExplanation:
      'Congratulations! Your desktop wallpaper, taskbar, and application icons appear. You can now click apps, browse files, or write code while the OS manages hardware and apps seamlessly in the background.',
    hinglishExplanation:
      'Badhai ho! Aapka Desktop, Taskbar aur App icons screen par aa gaye hain. Ab aap koi bhi app chala sakte ho aur OS background mein CPU, RAM aur hardware ko manage karta rahega.',
    technicalExplanation:
      'The Desktop Environment / Shell (GNOME, KDE, Explorer.exe, Aqua) starts the window manager, renders the GUI compositor, mounts user drives, and enters an event-driven loop waiting for user input and dispatching system calls for launched applications.',
    realLifeAnalogy:
      'The restaurant doors are open, tables are set, and guests can now order any dish from the menu!',
    whyImportant:
      'This completes the journey from lifeless hardware to an interactive, user-friendly computing environment.',
    whatHappensInternally: [
      'Window Manager & Desktop Shell render wallpaper, dock, and app icons.',
      'User-level startup apps initialize.',
      'OS continuously handles interrupts, scheduling, and system calls.',
      'Boot sequence complete — System Ready!',
    ],
    highlightedComponent: 'GUI Shell & User Applications',
  },
];

export interface SysCallCategory {
  id: string;
  name: string;
  description: string;
  examples: string[];
  color: string;
}

export const SYSCALL_CATEGORIES: SysCallCategory[] = [
  {
    id: 'process',
    name: 'Process Control',
    description: 'Create, terminate, load, execute, and wait for processes.',
    examples: ['fork()', 'exec()', 'exit()', 'wait()'],
    color: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'file',
    name: 'File Management',
    description: 'Create, open, read, write, close, and delete files.',
    examples: ['open()', 'read()', 'write()', 'close()'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'device',
    name: 'Device Management',
    description: 'Request, release, read, write, and configure hardware devices.',
    examples: ['ioctl()', 'read()', 'write()'],
    color: 'from-emerald-500 to-teal-400',
  },
  {
    id: 'info',
    name: 'Information Maintenance',
    description: 'Get or set time, date, process IDs, and system attributes.',
    examples: ['getpid()', 'time()', 'uname()'],
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'comm',
    name: 'Communication',
    description: 'Create/delete connections, send/receive messages via pipes or sockets.',
    examples: ['pipe()', 'shmget()', 'send()', 'recv()'],
    color: 'from-sky-500 to-indigo-500',
  },
  {
    id: 'protection',
    name: 'Protection',
    description: 'Control access permissions to files and system resources.',
    examples: ['chmod()', 'umask()', 'chown()'],
    color: 'from-rose-500 to-red-500',
  },
];

export interface SimulatedSysCall {
  id: string;
  name: string;
  category: string;
  signature: string;
  summary: string;
  defaultParams: Record<string, string>;
  paramLabels: Record<string, string>;
  simulatedReturn: (params: Record<string, string>) => string;
  steps: {
    step: number;
    title: string;
    activeNode: 'app' | 'interface' | 'kernel' | 'hardware';
    mode: 'USER' | 'KERNEL';
    detail: string;
  }[];
}

export const SIMULATED_SYSCALLS: SimulatedSysCall[] = [
  {
    id: 'read',
    name: 'Read a File',
    category: 'File Management',
    signature: 'read(fd, buffer, count)',
    summary: 'Reads bytes from an opened file descriptor into a user-space buffer.',
    defaultParams: { filename: 'notes.txt', fd: '3', bytes: '128' },
    paramLabels: { filename: 'Target File', fd: 'File Descriptor (fd)', bytes: 'Bytes to Read' },
    simulatedReturn: (p) =>
      `Returned ${p.bytes} bytes from "${p.filename}" (fd=${p.fd}) → Buffer: "OS Explorer: Kernel Mode Safe Read OK!"`,
    steps: [
      {
        step: 1,
        title: 'User Clicks Read File',
        activeNode: 'app',
        mode: 'USER',
        detail: 'Application prepares buffer and invokes library wrapper read(fd, buf, count) in User Mode.',
      },
      {
        step: 2,
        title: 'Request Sent to OS',
        activeNode: 'app',
        mode: 'USER',
        detail: 'Parameters (fd, buffer pointer, byte count) are placed in CPU registers.',
      },
      {
        step: 3,
        title: 'System Call Interface',
        activeNode: 'interface',
        mode: 'USER',
        detail: 'System Call Interface looks up SYS_READ in the System Call Table and triggers a software trap.',
      },
      {
        step: 4,
        title: 'Mode Switch: User → Kernel',
        activeNode: 'kernel',
        mode: 'KERNEL',
        detail: 'CPU flips the Mode Bit from 1 (User) to 0 (Kernel) and switches to the kernel stack.',
      },
      {
        step: 5,
        title: 'Kernel Checks & Disk I/O',
        activeNode: 'hardware',
        mode: 'KERNEL',
        detail: 'Kernel verifies file permissions, locates disk blocks via VFS, and reads data from storage hardware.',
      },
      {
        step: 6,
        title: 'Data Copied & Result Returned',
        activeNode: 'interface',
        mode: 'KERNEL',
        detail: 'Kernel safely copies bytes into the user buffer and sets return value (bytes read).',
      },
      {
        step: 7,
        title: 'Return to User Mode',
        activeNode: 'app',
        mode: 'USER',
        detail: 'CPU flips Mode Bit back to 1 (User Mode) and the application displays the file contents.',
      },
    ],
  },
  {
    id: 'open',
    name: 'Open a File',
    category: 'File Management',
    signature: 'open(pathname, flags)',
    summary: 'Requests the OS to locate a file and return a File Descriptor (fd).',
    defaultParams: { pathname: '/home/student/lab.c', flags: 'O_RDONLY' },
    paramLabels: { pathname: 'File Path', flags: 'Access Flags' },
    simulatedReturn: (p) => `Success: Allocated File Descriptor fd = 4 for "${p.pathname}" (${p.flags})`,
    steps: [
      { step: 1, title: 'App Calls open()', activeNode: 'app', mode: 'USER', detail: 'User program calls open(pathname, flags).' },
      { step: 2, title: 'Marshal Arguments', activeNode: 'app', mode: 'USER', detail: 'Path string pointer and flags are prepared.' },
      { step: 3, title: 'System Call Trap', activeNode: 'interface', mode: 'USER', detail: 'System Call Interface dispatches SYS_OPEN.' },
      { step: 4, title: 'Enter Kernel Mode', activeNode: 'kernel', mode: 'KERNEL', detail: 'Mode bit changes 1 → 0. Kernel takes control.' },
      { step: 5, title: 'Directory & Permission Check', activeNode: 'hardware', mode: 'KERNEL', detail: 'VFS traverses directories on disk and validates user permissions.' },
      { step: 6, title: 'Create File Table Entry', activeNode: 'kernel', mode: 'KERNEL', detail: 'Kernel allocates lowest unused fd (e.g. 4) in PCB.' },
      { step: 7, title: 'Return fd to App', activeNode: 'app', mode: 'USER', detail: 'Mode bit resets to 1; app receives fd = 4.' },
    ],
  },
  {
    id: 'write',
    name: 'Write a File',
    category: 'File Management',
    signature: 'write(fd, data, count)',
    summary: 'Writes user-space data safely to a file or output stream via the kernel.',
    defaultParams: { fd: '4', data: 'Hello OS Kernel!', count: '16' },
    paramLabels: { fd: 'File Descriptor', data: 'Data Payload', count: 'Byte Count' },
    simulatedReturn: (p) => `Success: Wrote ${p.count} bytes ("${p.data}") to fd=${p.fd}`,
    steps: [
      { step: 1, title: 'App Calls write()', activeNode: 'app', mode: 'USER', detail: 'App prepares string buffer to write.' },
      { step: 2, title: 'Pass Parameters', activeNode: 'app', mode: 'USER', detail: 'fd, buffer address, and byte count loaded into registers.' },
      { step: 3, title: 'System Call Interface', activeNode: 'interface', mode: 'USER', detail: 'Trap instruction invokes SYS_WRITE.' },
      { step: 4, title: 'Switch to Kernel Mode', activeNode: 'kernel', mode: 'KERNEL', detail: 'CPU switches to privileged Kernel Mode (bit = 0).' },
      { step: 5, title: 'Validate & Buffer Write', activeNode: 'hardware', mode: 'KERNEL', detail: 'Kernel checks write permission and flushes blocks to disk controller.' },
      { step: 6, title: 'Update File Offset', activeNode: 'kernel', mode: 'KERNEL', detail: 'Kernel updates file pointer and sets bytes-written return code.' },
      { step: 7, title: 'Return to User Mode', activeNode: 'app', mode: 'USER', detail: 'Control returns to User Mode with bytes written.' },
    ],
  },
  {
    id: 'fork',
    name: 'Create a Process',
    category: 'Process Control',
    signature: 'fork()',
    summary: 'Creates a new child process by duplicating the calling parent process.',
    defaultParams: { parentPid: '1042', processName: 'worker_child' },
    paramLabels: { parentPid: 'Parent PID', processName: 'Child Label' },
    simulatedReturn: (p) => `Parent (PID ${p.parentPid}) received child PID = 1043 ("${p.processName}"); Child received 0.`,
    steps: [
      { step: 1, title: 'Parent Calls fork()', activeNode: 'app', mode: 'USER', detail: 'Running process requests creation of a child process.' },
      { step: 2, title: 'Invoke POSIX Wrapper', activeNode: 'app', mode: 'USER', detail: 'C library triggers fork() system call.' },
      { step: 3, title: 'System Call Interface', activeNode: 'interface', mode: 'USER', detail: 'SYS_FORK dispatched via syscall trap.' },
      { step: 4, title: 'Kernel Mode Entry', activeNode: 'kernel', mode: 'KERNEL', detail: 'CPU enters Kernel Mode (bit = 0).' },
      { step: 5, title: 'Allocate PCB & Memory', activeNode: 'hardware', mode: 'KERNEL', detail: 'Kernel allocates new PID (1043), duplicates PCB, and sets Copy-on-Write page tables.' },
      { step: 6, title: 'Add to Ready Queue', activeNode: 'kernel', mode: 'KERNEL', detail: 'Child process is placed in the Ready Queue for CPU scheduling.' },
      { step: 7, title: 'Return to User Mode', activeNode: 'app', mode: 'USER', detail: 'Parent gets child PID (1043), child gets 0 in User Mode.' },
    ],
  },
  {
    id: 'pipe',
    name: 'Communicate Between Processes (IPC)',
    category: 'Communication',
    signature: 'pipe(pipefd[2])',
    summary: 'Creates a unidirectional kernel-managed data channel between two processes.',
    defaultParams: { sender: 'Process A', receiver: 'Process B', message: 'Ping!' },
    paramLabels: { sender: 'Sender Process', receiver: 'Receiver Process', message: 'IPC Message' },
    simulatedReturn: (p) =>
      `Pipe created [rd=5, wr=6]: "${p.sender}" sent "${p.message}" → "${p.receiver}" received cleanly.`,
    steps: [
      { step: 1, title: 'Request IPC Channel', activeNode: 'app', mode: 'USER', detail: 'Process A calls pipe() to establish communication.' },
      { step: 2, title: 'Pass Array Pointer', activeNode: 'app', mode: 'USER', detail: 'User space passes pipefd[2] array.' },
      { step: 3, title: 'System Call Interface', activeNode: 'interface', mode: 'USER', detail: 'SYS_PIPE trap triggered.' },
      { step: 4, title: 'Kernel Mode Transition', activeNode: 'kernel', mode: 'KERNEL', detail: 'CPU enters Kernel Mode.' },
      { step: 5, title: 'Allocate Kernel Ring Buffer', activeNode: 'hardware', mode: 'KERNEL', detail: 'Kernel allocates shared RAM buffer and two file descriptors (read/write).' },
      { step: 6, title: 'Transfer Message Safely', activeNode: 'kernel', mode: 'KERNEL', detail: 'Kernel synchronizes write from Process A and read by Process B.' },
      { step: 7, title: 'Return to User Mode', activeNode: 'app', mode: 'USER', detail: 'Both processes continue in User Mode with isolated memory.' },
    ],
  },
  {
    id: 'ioctl',
    name: 'Device I/O Control',
    category: 'Device Management',
    signature: 'ioctl(dev_fd, request, arg)',
    summary: 'Sends a control command to a hardware device driver safely through the kernel.',
    defaultParams: { device: '/dev/printer0', command: 'GET_STATUS' },
    paramLabels: { device: 'Device Node', command: 'Control Command' },
    simulatedReturn: (p) => `Device "${p.device}" [${p.command}] → Status: ONLINE_READY (Paper: OK)`,
    steps: [
      { step: 1, title: 'App Requests Device Op', activeNode: 'app', mode: 'USER', detail: 'App needs status from hardware device.' },
      { step: 2, title: 'Prepare ioctl Args', activeNode: 'app', mode: 'USER', detail: 'Device descriptor and command code prepared.' },
      { step: 3, title: 'System Call Interface', activeNode: 'interface', mode: 'USER', detail: 'SYS_IOCTL trap sent to kernel.' },
      { step: 4, title: 'Enter Kernel Mode', activeNode: 'kernel', mode: 'KERNEL', detail: 'CPU switches to Kernel Mode to allow driver access.' },
      { step: 5, title: 'Device Driver Execution', activeNode: 'hardware', mode: 'KERNEL', detail: 'Kernel routes command to the hardware device driver & controller.' },
      { step: 6, title: 'Hardware Response', activeNode: 'kernel', mode: 'KERNEL', detail: 'Driver returns device status register value to kernel.' },
      { step: 7, title: 'Return to User Mode', activeNode: 'app', mode: 'USER', detail: 'Mode bit returns to 1; app displays device status.' },
    ],
  },
];

export interface StructureComparisonRow {
  feature: string;
  monolithic: string;
  layered: string;
  microkernel: string;
}

export const OS_STRUCTURE_COMPARISON: StructureComparisonRow[] = [
  {
    feature: 'Architecture',
    monolithic: 'Single large kernel binary in kernel space',
    layered: 'Hierarchical stack of layers (Layer 0 to N)',
    microkernel: 'Minimal kernel + external user-space servers',
  },
  {
    feature: 'Component Organization',
    monolithic: 'All services (FS, drivers, scheduling) inside one kernel',
    layered: 'Each layer handles a specific abstraction level',
    microkernel: 'Only IPC, basic scheduling & memory in kernel',
  },
  {
    feature: 'Communication',
    monolithic: 'Direct function calls (very fast)',
    layered: 'Adjacent layer-to-layer calls',
    microkernel: 'Message passing (IPC) between servers',
  },
  {
    feature: 'Performance',
    monolithic: 'Highest (minimal overhead)',
    layered: 'Moderate (multi-layer traversal overhead)',
    microkernel: 'Lower than monolithic (IPC & context switches)',
  },
  {
    feature: 'Reliability & Fault Isolation',
    monolithic: 'Low (one driver bug can crash entire OS)',
    layered: 'Moderate (errors contained within layers)',
    microkernel: 'Very High (driver crash does not crash kernel)',
  },
  {
    feature: 'Maintenance & Extensibility',
    monolithic: 'Harder to modify without risking side effects',
    layered: 'Easy to debug & test layer by layer',
    microkernel: 'Very easy to add/replace user-space services',
  },
  {
    feature: 'Examples',
    monolithic: 'Traditional UNIX, Linux (with loadable modules)',
    layered: 'THE OS, early VMS',
    microkernel: 'Mach, QNX, MINIX 3 (Hybrid: Windows NT, macOS XNU)',
  },
];
