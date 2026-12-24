import React, { useState } from 'react';
import { certificationBlueprints, architectureLayers } from '../data/blueprint.js';
import TrackBadge from './TrackBadge.jsx';

const barColors = {
  lime: 'bg-[#76B900]',
  sky: 'bg-sky-400',
  purple: 'bg-purple-400',
};

export default function BlueprintTopology() {
  const [selectedLayer, setSelectedLayer] = useState('rail');
  const layer = architectureLayers[selectedLayer];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {certificationBlueprints.map((bp) => (
          <div key={bp.code} className="min-w-0 bg-[#131c2b] border border-slate-800 rounded-xl p-5">
            <div className="mb-2.5">
              <TrackBadge track={bp.code} label={`${bp.code} • ${bp.level}`} />
            </div>
            <h3 className="text-base font-bold text-slate-100 mb-1">{bp.title}</h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">{bp.summary}</p>

            <div className="space-y-3">
              {bp.domains.map((d) => (
                <div key={d.name}>
                  <div className="flex justify-between gap-2 text-xs mb-1">
                    <span className="text-slate-300 min-w-0">{d.name}</span>
                    <strong className="font-mono text-slate-200 shrink-0">{d.weight}%</strong>
                  </div>
                  <div className="h-1.5 bg-[#080c12] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barColors[bp.accent]}`}
                      style={{ width: `${d.weight}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 min-w-0 bg-[#090d15] border border-slate-800 rounded-xl p-4 overflow-x-auto">
          <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
            <strong className="text-sm text-slate-200">
              Interactive Rail-Optimized AI Factory Topology (Click any tier to inspect)
            </strong>
            <span className="text-xs text-slate-400 font-mono">400G NDR / Spectrum-X + NVLink</span>
          </div>

          <svg
            viewBox="0 0 780 360"
            className="w-full h-auto min-w-[600px]"
            aria-label="Rail-Optimized AI Factory Diagram"
          >
            <g className="cursor-pointer hover:opacity-85 transition" onClick={() => setSelectedLayer('spine')}>
              <rect x="70" y="18" width="290" height="48" rx="8" fill="#1b142e" stroke="#c084fc" strokeWidth="1.8" />
              <text x="215" y="39" fill="#e9d5ff" fontSize="11.5" fontWeight="700" textAnchor="middle">
                Spine Group A (Quantum-2 / SN5600)
              </text>
              <text x="215" y="55" fill="#a78bfa" fontSize="9.5" textAnchor="middle">
                Non-Blocking Fat-Tree / Adaptive Routing
              </text>

              <rect x="420" y="18" width="290" height="48" rx="8" fill="#1b142e" stroke="#c084fc" strokeWidth="1.8" />
              <text x="565" y="39" fill="#e9d5ff" fontSize="11.5" fontWeight="700" textAnchor="middle">
                Spine Group B (Quantum-2 / SN5600)
              </text>
              <text x="565" y="55" fill="#a78bfa" fontSize="9.5" textAnchor="middle">
                ECN / RoCEv2 Lossless / UFM Managed
              </text>
            </g>

            <g stroke="#6d28d9" strokeWidth="1.4" opacity="0.7">
              <line x1="215" y1="66" x2="115" y2="118" />
              <line x1="215" y1="66" x2="295" y2="118" />
              <line x1="215" y1="66" x2="485" y2="118" />
              <line x1="215" y1="66" x2="665" y2="118" />
              <line x1="565" y1="66" x2="115" y2="118" />
              <line x1="565" y1="66" x2="295" y2="118" />
              <line x1="565" y1="66" x2="485" y2="118" />
              <line x1="565" y1="66" x2="665" y2="118" />
            </g>

            <g className="cursor-pointer hover:opacity-85 transition" onClick={() => setSelectedLayer('rail')}>
              <rect x="35" y="118" width="160" height="46" rx="7" fill="#112236" stroke="#38bdf8" strokeWidth="1.7" />
              <text x="115" y="138" fill="#bae6fd" fontSize="11" fontWeight="700" textAnchor="middle">Rail 0 Leaf</text>
              <text x="115" y="153" fill="#7dd3fc" fontSize="9.5" textAnchor="middle">GPU0 / mlx5_0</text>

              <rect x="215" y="118" width="160" height="46" rx="7" fill="#112236" stroke="#38bdf8" strokeWidth="1.7" />
              <text x="295" y="138" fill="#bae6fd" fontSize="11" fontWeight="700" textAnchor="middle">Rail 1 Leaf</text>
              <text x="295" y="153" fill="#7dd3fc" fontSize="9.5" textAnchor="middle">GPU1 / mlx5_1</text>

              <rect x="405" y="118" width="160" height="46" rx="7" fill="#112236" stroke="#38bdf8" strokeWidth="1.7" />
              <text x="485" y="138" fill="#bae6fd" fontSize="11" fontWeight="700" textAnchor="middle">Rail 2..6 Leaves</text>
              <text x="485" y="153" fill="#7dd3fc" fontSize="9.5" textAnchor="middle">1:1 Rail Affinity</text>

              <rect x="585" y="118" width="160" height="46" rx="7" fill="#112236" stroke="#38bdf8" strokeWidth="1.7" />
              <text x="665" y="138" fill="#bae6fd" fontSize="11" fontWeight="700" textAnchor="middle">Rail 7 Leaf</text>
              <text x="665" y="153" fill="#7dd3fc" fontSize="9.5" textAnchor="middle">GPU7 / mlx5_7</text>
            </g>

            <g stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.8">
              <line x1="115" y1="164" x2="145" y2="215" />
              <line x1="115" y1="164" x2="485" y2="215" />
              <line x1="295" y1="164" x2="225" y2="215" />
              <line x1="295" y1="164" x2="565" y2="215" />
              <line x1="665" y1="164" x2="345" y2="215" />
              <line x1="665" y1="164" x2="665" y2="215" />
            </g>

            <g className="cursor-pointer hover:opacity-85 transition" onClick={() => setSelectedLayer('node')}>
              <rect x="35" y="215" width="340" height="126" rx="10" fill="#101b12" stroke="#76B900" strokeWidth="1.8" />
              <text x="205" y="237" fill="#bef264" fontSize="11" fontWeight="700" textAnchor="middle">
                DGX / HGX Node 01 (PCIe PIX Affinity)
              </text>
              <rect x="49" y="248" width="312" height="34" rx="5" fill="#172536" stroke="#38bdf8" />
              <text x="205" y="269" fill="#e2e8f0" fontSize="9.5" textAnchor="middle">
                8x ConnectX-7 (mlx5_0..7) + 2x BlueField-3
              </text>
              <rect x="49" y="292" width="312" height="36" rx="5" fill="#1b2e13" stroke="#76B900" />
              <text x="205" y="314" fill="#d9f99d" fontSize="9.5" fontWeight="700" textAnchor="middle">
                8x GPUs + NVSwitch Mesh (NVLink)
              </text>
            </g>

            <g className="cursor-pointer hover:opacity-85 transition" onClick={() => setSelectedLayer('nvlink')}>
              <rect x="405" y="215" width="340" height="126" rx="10" fill="#101b12" stroke="#76B900" strokeWidth="1.8" />
              <text x="575" y="237" fill="#bef264" fontSize="11" fontWeight="700" textAnchor="middle">
                DGX / HGX Node 02 (NVSwitch Mesh)
              </text>
              <rect x="419" y="248" width="312" height="34" rx="5" fill="#172536" stroke="#38bdf8" />
              <text x="575" y="269" fill="#e2e8f0" fontSize="9.5" textAnchor="middle">
                8x ConnectX-7 (mlx5_0..7) + 2x BlueField-3
              </text>
              <rect x="419" y="292" width="312" height="36" rx="5" fill="#1b2e13" stroke="#76B900" />
              <text x="575" y="314" fill="#d9f99d" fontSize="9.5" fontWeight="700" textAnchor="middle">
                8x GPUs + NVSwitch Mesh (NVLink)
              </text>
            </g>
          </svg>
        </div>

        <div className="lg:col-span-4 min-w-0 bg-[#131c2b] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-500/15 text-purple-300 border border-purple-400/40 mb-3">
              {layer.badge}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">{layer.title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 break-words">
              {layer.description}
            </p>
          </div>
          <div className="bg-[#070a0f] border border-slate-800 rounded-lg p-3 overflow-x-auto">
            <pre className="text-xs text-emerald-200 leading-relaxed whitespace-pre-wrap break-words">
              {layer.commands}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
