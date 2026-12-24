import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { drillQuestions } from '../data/drillQuestions.js';
import TrackBadge from './TrackBadge.jsx';

export default function ExamDrill({ answers, onAnswer, onReset }) {
  const [filter, setFilter] = useState('ALL');
  const tracks = ['ALL', 'NCA-AIIO', 'NCP-AII', 'NCP-AIN'];

  const visible = drillQuestions.filter((q) => filter === 'ALL' || q.track === filter);
  const score = drillQuestions.filter((q) => answers[q.id] === q.ans).length;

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
              {t === 'ALL' ? `All ${drillQuestions.length} Scenarios` : t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs sm:text-sm text-slate-200">
            Score: <strong className="text-[#76B900]">{score}</strong> / {drillQuestions.length}
          </span>
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#131c2b] border border-slate-700 hover:border-slate-500 text-slate-200 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {visible.map((q, idx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          return (
            <div key={q.id} className="bg-[#131c2b] border border-slate-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-2.5">
                <TrackBadge track={q.track} />
                <span className="text-xs font-mono text-slate-400">Scenario #{idx + 1}</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-100 mb-3">{q.q}</p>

              <div className="space-y-2">
                {q.opts.map((opt, oIdx) => {
                  let cls = 'bg-[#0c121c] border-slate-800 hover:border-slate-600 text-slate-200';
                  if (answered) {
                    if (oIdx === q.ans) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-200';
                    else if (oIdx === picked) cls = 'bg-red-500/15 border-red-500 text-red-200';
                  }
                  return (
                    <button
                      key={oIdx}
                      onClick={() => onAnswer(q.id, oIdx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition cursor-pointer ${cls}`}
                    >
                      {String.fromCharCode(65 + oIdx)}. {opt}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="mt-3.5 p-3.5 rounded-lg bg-slate-900/90 border-l-4 border-[#76B900] text-xs sm:text-sm text-slate-300">
                  <strong className="text-[#76B900]">Root-Cause Rationale: </strong>
                  {q.why}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
