import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Sparkles, X, Zap } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useLearning();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            className={`pointer-events-auto rounded-xl p-4 shadow-2xl border backdrop-blur-xl flex items-start gap-3 ${
              toast.type === 'badge'
                ? 'bg-gradient-to-r from-amber-950/90 to-purple-950/90 border-amber-400/40'
                : 'bg-[#0d1430]/95 border-blue-500/35'
            }`}
          >
            <div
              className={`p-2 rounded-lg shrink-0 ${
                toast.type === 'badge'
                  ? 'bg-amber-500/20 text-amber-300'
                  : toast.type === 'xp'
                  ? 'bg-blue-500/20 text-blue-300'
                  : 'bg-purple-500/20 text-purple-300'
              }`}
            >
              {toast.type === 'badge' ? (
                <Award className="w-5 h-5" />
              ) : toast.type === 'xp' ? (
                <Zap className="w-5 h-5" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white">{toast.title}</p>
              <p className="text-xs text-slate-300 mt-0.5">{toast.subtitle}</p>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
