import { useState } from 'react';

const team = Array.from({ length: 9 }).map((_, idx) => ({
  id: idx + 1,
  name: idx === 8 ? 'University Supervisor' : `Developer ${idx + 1}`,
  role: idx === 8 ? 'Academic Lead' : 'Frontend / Security Engineer',
  github: 'https://github.com/example',
  bio: 'Focused on resilient operator-facing tooling, secure UX patterns, and high-clarity design systems.',
}));

export function AboutPage() {
  const [selected, setSelected] = useState(null);

  return (
    <section>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((person) => (
          <button key={person.id} onClick={() => setSelected(person)} className="cyber-card p-4 text-left hover:border-cyber-accent/40">
            <div className="mb-3 h-24 rounded-lg bg-zinc-700" />
            <h3 className="font-medium">{person.name}</h3>
            <p className="text-xs text-zinc-400">{person.role}</p>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-hyper">
          <article className="cyber-card w-[92vw] max-w-lg p-6">
            <h3 className="text-lg font-semibold text-cyber-accent">{selected.name}</h3>
            <p className="mt-2 text-sm text-zinc-300">{selected.bio}</p>
            <p className="mt-3 text-sm">Role: {selected.role}</p>
            <a className="mt-1 block text-sm underline" href={selected.github} target="_blank" rel="noreferrer">GitHub</a>
            <button onClick={() => setSelected(null)} className="mt-5 rounded-lg border border-cyber-accent px-4 py-2">Close</button>
          </article>
        </div>
      ) : null}
    </section>
  );
}
