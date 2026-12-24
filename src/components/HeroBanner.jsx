import React from 'react';
import { CheckCircle2, Clock, Github, Linkedin } from 'lucide-react';

export default function HeroBanner({ profile, totalLabs }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#121b2a] via-[#0d1421] to-[#090e17] border border-slate-800/90 rounded-2xl p-6 sm:p-8 mb-6 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-2xl">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#76B900] to-transparent opacity-80" />

      <div className="lg:col-span-8 min-w-0 flex flex-col justify-between">
        <div>
          {/* Highlighted Certification Status Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <div className="inline-flex items-center gap-2 pl-3 pr-2 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono">
              <span className="font-bold text-slate-200">NCA-AIIO</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#76B900]/20 text-lime-300 border border-[#76B900]/40 font-sans font-semibold text-[11px]">
                <CheckCircle2 className="w-3 h-3" />
                Certified
              </span>
            </div>

            <div className="inline-flex items-center gap-2 pl-3 pr-2 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono">
              <span className="font-bold text-slate-200">NCP-AII</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/40 font-sans font-semibold text-[11px]">
                <CheckCircle2 className="w-3 h-3" />
                Certified
              </span>
            </div>

            <div className="inline-flex items-center gap-2 pl-3 pr-2 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono">
              <span className="font-bold text-slate-200">NCP-AIN</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/40 font-sans font-semibold text-[11px]">
                <Clock className="w-3 h-3" />
                In Prep
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-white mb-3 leading-tight">
            NVIDIA AI Factory Architecture &amp; Lab Reference
          </h1>

          <p className="text-sm sm:text-[15px] text-slate-400 max-w-2xl mb-6 leading-relaxed">
            {profile.bio}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 border-t border-slate-800/80 text-xs sm:text-sm text-slate-400">
          <span className="text-slate-200 font-semibold">{profile.name}</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400">AI Infrastructure &amp; Networking</span>
          <div className="flex items-center gap-4 sm:ml-auto shrink-0">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#76B900] transition"
            >
              <Github className="w-3.5 h-3.5" />
              IaC Repo
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#76B900] transition"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 min-w-0 grid grid-cols-2 gap-3 content-center">
        <div className="bg-[#080c12]/80 border border-slate-800/90 rounded-xl p-4">
          <div className="font-mono text-xl font-bold text-[#76B900] whitespace-nowrap">
            {totalLabs} Labs
          </div>
          <div className="text-xs text-slate-400 mt-1 leading-snug">
            Reference &amp; Sim Runbooks
          </div>
        </div>

        <div className="bg-[#080c12]/80 border border-slate-800/90 rounded-xl p-4">
          <div className="font-mono text-xl font-bold text-[#76B900] whitespace-nowrap">
            3 Tracks
          </div>
          <div className="text-xs text-slate-400 mt-1 leading-snug">
            Compute, Ops &amp; Fabric
          </div>
        </div>

        <div className="bg-[#080c12]/80 border border-slate-800/90 rounded-xl p-4">
          <div className="font-mono text-xl font-bold text-[#76B900] whitespace-nowrap">
            10 CLIs
          </div>
          <div className="text-xs text-slate-400 mt-1 leading-snug">
            Diagnostic Shell Presets
          </div>
        </div>

        <div className="bg-[#080c12]/80 border border-slate-800/90 rounded-xl p-4">
          <div className="font-mono text-lg sm:text-xl font-bold text-[#76B900] whitespace-nowrap">
            400G / 800G
          </div>
          <div className="text-xs text-slate-400 mt-1 leading-snug">
            NDR IB &amp; Spectrum-X
          </div>
        </div>
      </div>
    </section>
  );
}
