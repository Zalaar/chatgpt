import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minimize2, X, PanelRightClose } from 'lucide-react';

const sessions = [
  { id: 'sess-1', name: 'Credential Pivot Chain' },
  { id: 'sess-2', name: 'PowerShell Armoring' },
  { id: 'sess-3', name: 'Agent Evasion Review' },
];

export function FloatingHistory({ open, onClose }) {
  const [activeSession, setActiveSession] = useState(null);
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <button
        className="fixed bottom-6 right-6 z-[95] rounded-full border border-cyber-accent bg-cyber-surface px-4 py-2"
        onClick={() => setMinimized(false)}
      >
        Restore History
      </button>
    );
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          drag
          dragMomentum={false}
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.16, ease: 'linear' }}
          className="fixed z-[100] w-[92vw] max-w-xl md:top-20 md:right-10 top-0 right-0 h-screen md:h-auto cyber-card shadow-float backdrop-blur-hyper"
        >
          <div className="cyber-headerbar relative">
            <h3 className="text-sm font-semibold">History</h3>
            <div className="absolute right-4 flex items-center gap-2">
              <button onClick={() => setMinimized(true)} aria-label="Minimize"><Minimize2 size={16} /></button>
              <button onClick={() => setActiveSession(null)} aria-label="Close Chat"><PanelRightClose size={16} /></button>
              <button onClick={onClose} aria-label="Close History"><X size={20} /></button>
            </div>
          </div>

          <div className="p-4">
            {!activeSession ? (
              <ul className="max-h-[70vh] space-y-2 overflow-y-auto pr-2">
                {sessions.map((session) => (
                  <li key={session.id}>
                    <button
                      onClick={() => setActiveSession(session)}
                      className="w-full rounded-lg border border-white/10 bg-cyber-view px-3 py-3 text-left hover:border-cyber-accent/50"
                    >
                      {session.name}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-2">
                <h4 className="font-medium text-cyber-accent">{activeSession.name}</h4>
                <div className="rounded-lg bg-cyber-view p-3 text-sm text-zinc-300">Loaded historical transcript...</div>
              </div>
            )}
          </div>

          <button
            className="md:hidden absolute top-3 left-4 rounded-md border border-cyber-accent px-2 py-1 text-xs"
            onClick={onClose}
          >
            X
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
