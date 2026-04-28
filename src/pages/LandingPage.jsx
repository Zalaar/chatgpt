import { useEffect, useState } from 'react';
import { Ghost, Map, ShieldAlert } from 'lucide-react';

const heroText = 'AI-Driven Source Code Obfuscation for Red Team Operations.';

const features = [
  { icon: Ghost, title: 'Stealth', copy: 'Mask signatures and evade static detection paths.' },
  { icon: Map, title: 'Control Flow Flattening', copy: 'Reshape predictable logic into maze-like execution.' },
  { icon: ShieldAlert, title: 'Adaptive Hardening', copy: 'Rotate obfuscation profiles by campaign objective.' },
];

export function LandingPage() {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    let index = 0;
    const t = setInterval(() => {
      setTyped(heroText.slice(0, index + 1));
      index += 1;
      if (index === heroText.length) clearInterval(t);
    }, 32);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="space-y-8">
      <div className="cyber-card p-8">
        <div className="font-mono text-lg text-cyber-accent">$ {typed}<span className="animate-caret">▌</span></div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {features.map(({ icon: Icon, title, copy }) => (
          <article key={title} className="cyber-card p-5">
            <Icon className="mb-3 text-cyber-accent" size={24} />
            <h3 className="mb-1 font-semibold">{title}</h3>
            <p className="text-sm text-zinc-300">{copy}</p>
          </article>
        ))}
      </div>

      <button className="rounded-full border border-cyber-accent bg-cyber-accent/20 px-8 py-3 font-semibold tracking-wide text-white shadow-glow transition hover:bg-cyber-accent/30">
        Launch Obfuscation Pipeline
      </button>
    </section>
  );
}
