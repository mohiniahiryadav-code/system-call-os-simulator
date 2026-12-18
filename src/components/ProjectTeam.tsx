import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, IdCard, Users, X } from 'lucide-react';

export interface TeamMember {
  enrollmentNo: string;
  name: string;
  workAssigned: string;
  details: string;
  photo: string;
}

// Arranged in ascending order of Enrollment No.
export const TEAM_MEMBERS: TeamMember[] = [
  {
    enrollmentNo: '0827CI241070',
    name: 'Mitali Rajput',
    workAssigned: 'Frontend & UI/UX',
    details:
      'Designed and built the responsive layout, navigation, multi-theme system, animations, and interactive user interface.',
    photo: './team/mitali.jpg',
  },
  {
    enrollmentNo: '0827CI241073',
    name: 'Mohini Yadav',
    workAssigned: 'Simulator & Quiz Integration',
    details:
      'Developed interactive Boot, System Call, and OS Structure simulations along with the self-assessment quiz engine.',
    photo: './team/mohini.jpg',
  },
  {
    enrollmentNo: '0827CI241077',
    name: 'Mrighisa Verma',
    workAssigned: 'Process and File Management',
    details:
      'Authored and structured the Process Management, CPU Scheduling, File Management, and Disk Scheduling learning modules.',
    photo: './team/mrighisa.jpg',
  },
  {
    enrollmentNo: '0827CI241080',
    name: 'Niharika Solanki',
    workAssigned: 'OS Theory & Educational Modules',
    details:
      'Prepared OS theory, Easy Notes (English & Hinglish), real-life analogies, and B.Tech examination revision content.',
    photo: './team/niharika.jpg',
  },
];

export const ProjectTeam: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Users className="w-3.5 h-3.5" /> Project Team (Sorted by Enrollment No.)
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            Meet the Team Behind OS Explorer
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Click on any member&apos;s photo to view their Name, Enrollment No., and Assigned Work.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TEAM_MEMBERS.map((member, idx) => (
          <motion.div
            key={member.enrollmentNo}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            whileHover={{ y: -4 }}
            className="glass-panel rounded-2xl overflow-hidden flex flex-col group"
          >
            <button
              type="button"
              onClick={() => setSelectedMember(member)}
              className="relative aspect-[4/4.4] w-full overflow-hidden bg-slate-900 cursor-pointer focus:outline-none"
              title={`Click to view ${member.name}'s details`}
            >
              <img
                src={member.photo}
                alt={member.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 py-2 text-left">
                <span className="text-[10px] font-mono font-semibold text-amber-300 bg-black/50 px-2 py-0.5 rounded">
                  Click photo for details
                </span>
              </div>
            </button>

            <div className="p-4 space-y-1.5">
              <p className="text-[11px] font-mono font-semibold text-blue-300">
                {member.enrollmentNo}
              </p>
              <h3 className="font-display text-base font-bold text-white">{member.name}</h3>
              <p className="text-xs text-slate-400">{member.workAssigned}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Member Details Modal on Photo Click */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel rounded-2xl max-w-md w-full overflow-hidden shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors"
                aria-label="Close member details"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[4/4] w-full bg-slate-900 overflow-hidden">
                <img
                  src={selectedMember.photo}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {selectedMember.name}
                  </h3>
                  <p className="text-xs font-mono text-blue-300 flex items-center gap-1.5 mt-1">
                    <IdCard className="w-3.5 h-3.5" />
                    Enrollment No: {selectedMember.enrollmentNo}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                  <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    Work Assigned: {selectedMember.workAssigned}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedMember.details}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
