import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import { defaultProfile } from '../data/profile.js';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#080c12]/85 backdrop-blur-md border-b border-slate-800/80 px-6 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#76B900] to-lime-800 grid place-items-center font-black text-slate-950 text-sm shadow-[0_0_20px_rgba(118,185,0,0.22)]">
            NV
          </div>
          <div>
            <div className="font-semibold text-sm sm:text-base tracking-tight text-slate-100">
              NVIDIA AI Factory Reference Hub
            </div>
            <div className="text-xs text-slate-400">
              Infrastructure, Operations &amp; High-Speed Fabric Architecture
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={defaultProfile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-slate-900/80 border border-slate-800 hover:border-slate-600 text-slate-300 hover:text-slate-100 transition"
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
          <a
            href={defaultProfile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#131c2b] border border-slate-700 hover:border-[#76B900] text-slate-100 transition"
          >
            <Linkedin className="w-3.5 h-3.5 text-[#76B900]" />
            Connect
          </a>
        </div>
      </div>
    </header>
  );
}
