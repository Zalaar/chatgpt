import { useEffect, useMemo, useRef, useState } from 'react';
import { FolderClock, Palette, UserCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { FloatingHistory } from '../components/FloatingHistory';

const seedMessages = [
  'User: Build an obfuscation profile for lateral movement scripts.',
  'AI: Profile generated with staged string splitting and dead-code insertion.',
  'User: Add anti-static-analysis checks.',
  'AI: Added environment keying and dynamic import wrappers.',
  'User: Export this as a reusable preset.',
  'AI: Preset exported as red-team-pivot-v4.',
];

export function ChatPage() {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const refs = useRef([]);
  const containerRef = useRef(null);

  const messages = useMemo(() => seedMessages.map((text, index) => ({ id: index, text })), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveDot(Number(visible.target.getAttribute('data-id')));
      },
      { root: containerRef.current, threshold: 0.65 },
    );

    refs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [messages.length]);

  return (
    <section className="relative mx-auto max-w-chat">
      <aside className="absolute -left-8 top-6 hidden md:flex flex-col gap-2">
        {messages.map((message) => (
          <button
            key={message.id}
            onClick={() => refs.current[message.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className={`h-2.5 w-2.5 rounded-full border border-cyber-accent transition ${
              activeDot === message.id ? 'bg-cyber-accent shadow-glow' : 'bg-transparent'
            }`}
            aria-label={`Go to prompt ${message.id + 1}`}
          />
        ))}
      </aside>

      <div
        ref={containerRef}
        className="cyber-card h-[70vh] overflow-y-auto p-4"
      >
        <div className="space-y-3">
          {messages.map((message) => (
            <motion.article
              layout
              transition={{ duration: 0.12, ease: 'linear' }}
              key={message.id}
              data-id={message.id}
              ref={(el) => (refs.current[message.id] = el)}
              className="rounded-xl border border-white/10 bg-cyber-view p-4"
            >
              {message.text}
            </motion.article>
          ))}
        </div>
      </div>

      <nav className="fixed right-4 top-1/2 z-50 flex w-[50px] -translate-y-1/2 flex-col items-center gap-4 rounded-full border border-white/10 bg-cyber-surface/80 py-4 backdrop-blur-hyper">
        <button aria-label="Theme density"><Palette size={18} /></button>
        <button aria-label="History" onClick={() => setHistoryOpen(true)}><FolderClock size={18} /></button>
        <button aria-label="Profile"><UserCircle2 size={18} /></button>
      </nav>

      <FloatingHistory open={historyOpen} onClose={() => setHistoryOpen(false)} />
    </section>
  );
}
