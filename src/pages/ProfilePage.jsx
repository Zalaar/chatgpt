import { useState } from 'react';

const tabs = ['Account', 'Subscription', 'API Keys', 'Appearance'];
const accentOptions = ['Red', 'Gray', 'White'];

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('Account');
  const [accent, setAccent] = useState('Red');

  return (
    <section className="grid gap-4 md:grid-cols-[220px,1fr]">
      <aside className="cyber-card p-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`mb-2 w-full rounded-lg px-3 py-2 text-left text-sm ${
              activeTab === tab ? 'bg-cyber-accent/20 text-white' : 'hover:bg-zinc-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </aside>

      <div className="cyber-card p-6 space-y-5">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full border border-cyber-accent/60 bg-zinc-800" />
          <div>
            <p className="font-semibold">Operator-21</p>
            <p className="text-sm text-zinc-300">Subscription: Pro / Academic</p>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">API Key Management</label>
          <input className="cyber-input" value="sk-••••••••••••••" readOnly />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Theme Density / Accent Color</p>
          <div className="flex gap-2">
            {accentOptions.map((item) => (
              <button
                key={item}
                onClick={() => setAccent(item)}
                className={`rounded-full border px-4 py-2 text-sm ${
                  accent === item ? 'border-cyber-accent bg-cyber-accent/20' : 'border-white/20'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
