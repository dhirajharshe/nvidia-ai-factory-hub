import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Check, FileCode } from 'lucide-react';
import TrackBadge from './TrackBadge.jsx';

export default function LabRunbooks({ labs, completedSteps, onToggleStep }) {
  const [filter, setFilter] = useState('ALL');
  const [openIds, setOpenIds] = useState({ [labs[0]?.id]: true });
  const [copiedId, setCopiedId] = useState(null);

  const tracks = ['ALL', 'NCA-AIIO', 'NCP-AII', 'NCP-AIN'];
  const visibleLabs = labs.filter((l) => filter === 'ALL' || l.track === filter);

  const toggleOpen = (id) => setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const copyConfig = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1400);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2">
          {tracks.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                filter === t
                  ? 'bg-[#76B900] border-[#76B900] text-slate-950'
                  : 'bg-[#0e141f] border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {t === 'ALL' ? `All ${labs.length} Runbooks` : t}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-400 font-mono">
          Modular source: src/data/labs/*.js
        </span>
      </div>

      <div className="space-y-3.5">
        {visibleLabs.map((lab) => {
          const isOpen = !!openIds[lab.id];
          return (
            <div key={lab.id} className="bg-[#131c2b] border border-slate-800 rounded-xl overflow-hidden">
              <div
                onClick={() => toggleOpen(lab.id)}
                className="px-5 py-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#182336] transition select-none"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <TrackBadge track={lab.track} />
                    {lab.artifactUrl && (
                      <a
                        href={lab.artifactUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-mono text-sky-300 hover:underline"
                      >
                        <FileCode className="w-3.5 h-3.5" />
                        Raw IaC File
                      </a>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-100">{lab.title}</h3>
                </div>
                <span className="text-[#76B900] shrink-0">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </div>

              {isOpen && (
                <div className="px-5 pb-5 pt-3 border-t border-slate-800 space-y-4">
                  <p className="text-xs sm:text-sm text-slate-300">
                    <strong className="text-slate-100">Objective:</strong> {lab.objective}
                  </p>

                  <ul className="space-y-2">
                    {lab.steps.map((step, idx) => {
                      const stepKey = `${lab.id}_${idx}`;
                      const isDone = !!completedSteps[stepKey];
                      return (
                        <li
                          key={stepKey}
                          className="flex items-start gap-2.5 text-xs sm:text-sm bg-[#080c12]/60 border border-slate-800/80 rounded-lg px-3.5 py-2.5"
                        >
                          <input
                            type="checkbox"
                            checked={isDone}
                            onChange={(e) => onToggleStep(stepKey, e.target.checked)}
                            className="mt-1 accent-[#76B900] cursor-pointer"
                          />
                          <span className={isDone ? 'line-through text-slate-500' : 'text-slate-200'}>{step}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="relative bg-[#070a0f] border border-slate-800 rounded-lg p-4 overflow-x-auto">
                    <button
                      onClick={() => copyConfig(lab.id, lab.code)}
                      className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
                    >
                      {copiedId === lab.id ? <Check className="w-3.5 h-3.5 text-[#76B900]" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === lab.id ? 'Copied' : 'Copy'}
                    </button>
                    <pre className="text-xs text-emerald-200 leading-relaxed pr-16">{lab.code}</pre>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
