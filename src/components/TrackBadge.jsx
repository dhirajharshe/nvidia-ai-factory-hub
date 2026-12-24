import React from 'react';

const styles = {
  'NCA-AIIO': 'bg-[#76B900]/15 text-lime-300 border-[#76B900]/40',
  'NCP-AII': 'bg-sky-500/15 text-sky-300 border-sky-400/40',
  'NCP-AIN': 'bg-purple-500/15 text-purple-300 border-purple-400/40',
};

export default function TrackBadge({ track, label }) {
  const cls = styles[track] || styles['NCA-AIIO'];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border ${cls}`}>
      {label || track}
    </span>
  );
}
