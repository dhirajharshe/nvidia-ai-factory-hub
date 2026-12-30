import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { defaultProfile } from './data/profile.js';
import { allLabs } from './data/labs/index.js';
import { drillQuestions } from './data/drillQuestions.js';
import Navbar from './components/Navbar.jsx';
import HeroBanner from './components/HeroBanner.jsx';
import BlueprintTopology from './components/BlueprintTopology.jsx';
import LabRunbooks from './components/LabRunbooks.jsx';
import CliSimulator from './components/CliSimulator.jsx';
import ExamDrill from './components/ExamDrill.jsx';
import { ProfileModal, LinkedInModal } from './components/Modals.jsx';

export default function App() {
  const [mode, setModeState] = useState(() => localStorage.getItem('nv_mod_mode') || 'showcase');
  const [activeTab, setActiveTab] = useState('blueprint');
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('nv_mod_profile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });
  const [completedSteps, setCompletedSteps] = useState(() =>
    JSON.parse(localStorage.getItem('nv_mod_steps') || '{}')
  );
  const [drillAnswers, setDrillAnswers] = useState(() =>
    JSON.parse(localStorage.getItem('nv_mod_drill') || '{}')
  );
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLinkedInModal, setShowLinkedInModal] = useState(false);

  const setMode = (m) => {
    setModeState(m);
    localStorage.setItem('nv_mod_mode', m);
  };

  const handleToggleStep = (key, checked) => {
    const next = { ...completedSteps, [key]: checked };
    setCompletedSteps(next);
    localStorage.setItem('nv_mod_steps', JSON.stringify(next));
  };

  const handleAnswerDrill = (qid, idx) => {
    const next = { ...drillAnswers, [qid]: idx };
    setDrillAnswers(next);
    localStorage.setItem('nv_mod_drill', JSON.stringify(next));
  };

  const handleResetDrill = () => {
    setDrillAnswers({});
    localStorage.removeItem('nv_mod_drill');
  };

  const handleSaveProfile = (updated) => {
    setProfile(updated);
    localStorage.setItem('nv_mod_profile', JSON.stringify(updated));
    setShowProfileModal(false);
  };

  const totalStepCount = allLabs.reduce((sum, l) => sum + l.steps.length, 0);
  const completedStepCount = Object.values(completedSteps).filter(Boolean).length;
  const drillScore = drillQuestions.filter((q) => drillAnswers[q.id] === q.ans).length;

  const tabs = [
    { id: 'blueprint', label: '1. Blueprint & Rail Topology' },
    { id: 'labs', label: `2. Production Lab Runbooks (${allLabs.length})` },
    { id: 'cli', label: '3. AI Factory CLI Simulator' },
    { id: 'drill', label: `4. Day-2 Troubleshooting Drill (${drillQuestions.length})` },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        mode={mode}
        setMode={setMode}
        onEditProfile={() => setShowProfileModal(true)}
        onOpenLinkedIn={() => setShowLinkedInModal(true)}
      />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 flex-1">
        <HeroBanner
          profile={profile}
          mode={mode}
          totalLabs={allLabs.length}
          completedStepCount={completedStepCount}
          totalStepCount={totalStepCount}
          drillScore={drillScore}
          totalQuestions={drillQuestions.length}
        />

        <nav className="flex flex-wrap gap-2 pb-3.5 mb-6 border-b border-slate-800">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                activeTab === t.id
                  ? 'bg-[#76B900]/15 text-lime-300 border-[#76B900] shadow-[0_0_14px_rgba(118,185,0,0.12)]'
                  : 'bg-[#0e141f] text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-600'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {activeTab === 'blueprint' && <BlueprintTopology />}
        {activeTab === 'labs' && (
          <LabRunbooks labs={allLabs} completedSteps={completedSteps} onToggleStep={handleToggleStep} />
        )}
        {activeTab === 'cli' && <CliSimulator />}
        {activeTab === 'drill' && (
          <ExamDrill answers={drillAnswers} onAnswer={handleAnswerDrill} onReset={handleResetDrill} />
        )}

        <footer className="mt-14 pt-5 border-t border-slate-800/80 text-xs text-slate-500 flex flex-wrap justify-between gap-3">
          <div>
            <strong className="text-slate-400">Portfolio Compliance Note:</strong> Original lab runbooks, topologies, YAML/NVUE templates, and troubleshooting drills built strictly from public NVIDIA documentation. Contains no NDA exam content.
          </div>
          <div>Modular Vite + React • Ready for Server → GitHub → Vercel CI/CD</div>
        </footer>
      </main>

      {showProfileModal && (
        <ProfileModal profile={profile} onSave={handleSaveProfile} onClose={() => setShowProfileModal(false)} />
      )}
      {showLinkedInModal && <LinkedInModal profile={profile} onClose={() => setShowLinkedInModal(false)} />}
      <Analytics />
    </div>
  );
}
