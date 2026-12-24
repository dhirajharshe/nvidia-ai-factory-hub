import React, { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';

export function ProfileModal({ profile, onSave, onClose }) {
  const [form, setForm] = useState(profile);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0e141f] border border-slate-700 rounded-2xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-base font-bold text-slate-100">Customize Candidate Header</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-slate-400 mb-4">
          For permanent production defaults on Vercel, edit <code className="text-lime-300">src/data/profile.js</code> on your server and push to Git.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#080c12] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Target Role / Title</label>
            <input
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full bg-[#080c12] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">GitHub Repository URL</label>
            <input
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
              className="w-full bg-[#080c12] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">LinkedIn Profile URL</label>
            <input
              value={form.linkedin}
              onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
              className="w-full bg-[#080c12] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-bold bg-[#76B900] text-slate-950 cursor-pointer"
            >
              Save Locally
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function LinkedInModal({ profile, onClose }) {
  const [copied, setCopied] = useState(false);

  const postText = `Built a modular NVIDIA AI Factory Lab & Certification Portfolio uniting hands-on infrastructure & fabric engineering across NVIDIA's three data center tracks:

• NCA-AIIO (AI Infrastructure & Operations): Kubernetes GPU Operator, mixed MIG partitioning, DCGM Prometheus XID alerting & GPUDirect Storage
• NCP-AII (AI Infrastructure): Out-of-band Redfish firmware audits, BlueField-3 DPU mode management, Slurm + Pyxis/Enroot & multi-node NCCL burn-in
• NCP-AIN (AI Networking): Rail-Optimized 400G NDR InfiniBand (UFM, OpenSM, ibdiagnet, PKeys) & Spectrum-X lossless RoCEv2 (Cumulus NVUE, PFC Watchdog, Adaptive Routing, Network Operator)

Deployed via a modular Vite + React GitOps workflow on Vercel with raw IaC runbooks and an interactive AI Factory CLI simulator.

Live Portfolio: ${profile.liveUrl || window.location.origin}
GitHub IaC Repo: ${profile.github}

#NVIDIA #AIInfrastructure #InfiniBand #SpectrumX #Kubernetes #Slurm #RDMA #DataCenter #HPC`;

  const copyPost = () => {
    navigator.clipboard.writeText(postText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0e141f] border border-slate-700 rounded-2xl max-w-2xl w-full p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-base font-bold text-slate-100">LinkedIn Featured Card &amp; Launch Post</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-slate-400 mb-3 leading-relaxed">
          1. Push your server repo to GitHub and import into <strong>Vercel</strong> (Framework Preset: <code>Vite</code>).<br />
          2. Add your live <code>.vercel.app</code> link under <strong>LinkedIn → Add profile section → Recommended → Add featured → Add a link</strong>.<br />
          3. Copy the launch post below:
        </p>

        <textarea
          readOnly
          value={postText}
          rows={12}
          className="w-full bg-[#080c12] border border-slate-800 rounded-lg p-3 font-mono text-xs text-slate-200 mb-4"
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 cursor-pointer">
            Close
          </button>
          <button
            onClick={copyPost}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#76B900] text-slate-950 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied to Clipboard!' : 'Copy Post Text'}
          </button>
        </div>
      </div>
    </div>
  );
}
