import React from 'react';
import {
  Activity,
  Award,
  Cpu,
  Disc,
  FolderOpen,
  Gauge,
  HardDrive,
  Layers,
  Power,
  Terminal,
  Trophy,
} from 'lucide-react';

export const TopicIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-6 h-6',
}) => {
  switch (name) {
    case 'Power':
      return <Power className={className} />;
    case 'Terminal':
      return <Terminal className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Gauge':
      return <Gauge className={className} />;
    case 'HardDrive':
      return <HardDrive className={className} />;
    case 'FolderOpen':
      return <FolderOpen className={className} />;
    case 'Disc':
      return <Disc className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Trophy':
      return <Trophy className={className} />;
    default:
      return <Award className={className} />;
  }
};
