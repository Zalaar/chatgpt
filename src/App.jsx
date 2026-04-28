import { useState } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './pages/LandingPage';
import { ProfilePage } from './pages/ProfilePage';
import { ChatPage } from './pages/ChatPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const pages = ['Landing', 'Profile', 'Chat', 'About', 'Contact'];

export default function App() {
  const [active, setActive] = useState('Landing');

  return (
    <main className="min-h-screen bg-cyber-window p-4 md:p-6">
      <div className="mx-auto max-w-6xl cyber-card overflow-hidden">
        <Header
          title={`Cyber-GNOME Console — ${active}`}
          rightSlot={
            <div className="flex gap-2">
              {pages.map((page) => (
                <button
                  key={page}
                  onClick={() => setActive(page)}
                  className={`rounded-md px-3 py-1 text-xs ${
                    active === page ? 'bg-cyber-accent/25 text-white' : 'bg-zinc-800 text-zinc-300'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          }
        />

        <div className="bg-cyber-view p-5 md:p-7">
          {active === 'Landing' && <LandingPage />}
          {active === 'Profile' && <ProfilePage />}
          {active === 'Chat' && <ChatPage />}
          {active === 'About' && <AboutPage />}
          {active === 'Contact' && <ContactPage />}
        </div>
      </div>
    </main>
  );
}
