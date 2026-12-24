# Modular NVIDIA AI Factory Portfolio (`NCA-AIIO` • `NCP-AII` • `NCP-AIN`)

A modular **Vite + React + Tailwind CSS** engineering portfolio and certification prep workspace designed for a **Dev/Lab Server → GitHub → Vercel** GitOps workflow.

## Modular Directory Layout

```text
nvidia-ai-factory-modular/
├── index.html                           # OpenGraph metadata & Vite entry HTML
├── package.json                         # Vite + React + Tailwind v4 dependencies
├── vite.config.js                       # Bound to 0.0.0.0:5173 for remote server SSH dev
├── vercel.json                          # Pre-wired Vercel Vite build configuration
├── scripts/
│   └── new-lab.mjs                      # CLI generator to append a new lab from your server
├── public/
│   ├── og-preview.png                   # 1200x630 LinkedIn Featured preview banner
│   └── labs/                            # Raw downloadable YAML, Ansible & Slurm IaC files
│       ├── gpu-operator-mig.yaml
│       ├── dcgm-prometheus-rules.yaml
│       ├── slurm-nccl-burnin.sbatch
│       ├── spectrum-x-nvue-playbook.yaml
│       └── network-operator-nicclusterpolicy.yaml
└── src/
    ├── App.jsx                          # Top-level state & tab router
    ├── data/                            # <--- EDIT THESE FILES TO ADD CONTENT
    │   ├── profile.js                   # Your name, role, GitHub, LinkedIn & Vercel URL
    │   ├── blueprint.js                 # Exam domain weights & SVG topology inspector data
    │   ├── cliCommands.js               # Simulated terminal commands & exam insights
    │   ├── drillQuestions.js            # Troubleshooting scenarios & rationales
    │   └── labs/
    │       ├── nca-aiio.js              # NCA-AIIO lab runbooks
    │       ├── ncp-aii.js               # NCP-AII lab runbooks
    │       ├── ncp-ain.js               # NCP-AIN lab runbooks
    │       └── index.js                 # Combines all track arrays automatically
    └── components/                      # Clean, isolated UI components
        ├── Navbar.jsx
        ├── HeroBanner.jsx
        ├── BlueprintTopology.jsx
        ├── LabRunbooks.jsx
        ├── CliSimulator.jsx
        ├── ExamDrill.jsx
        ├── Modals.jsx
        └── TrackBadge.jsx
```

---

## 1. Run & Develop on Your Linux Lab Server

Requires **Node.js 20+** on your server.

```bash
unzip nvidia-ai-factory-modular.zip -d nvidia-ai-factory-portfolio
cd nvidia-ai-factory-portfolio

npm install
npm run dev
```

Because `vite.config.js` binds `--host 0.0.0.0 --port 5173`, you can preview live changes from your laptop via:
- **VS Code Remote-SSH:** Automatically forwards `http://localhost:5173`
- **SSH Tunnel:** `ssh -L 5173:localhost:5173 user@your-server-ip`
- **LAN IP:** `http://<your-server-ip>:5173`

---

## 2. Add New Labs Modularly from Your Server

Whenever you complete a new lab on your server:
1. *(Optional)* Drop any raw YAML, Ansible playbook, or `.sbatch` script into `public/labs/my-new-lab.yaml`.
2. Run the scaffolding helper (or edit `src/data/labs/ncp-ain.js` directly):
   ```bash
   node scripts/new-lab.mjs NCP-AIN "Lab 10: Spectrum-X RoCEv2 Congestion Telemetry"
   ```
3. Commit and push to GitHub — Vercel builds and deploys automatically:
   ```bash
   git add .
   git commit -m "feat(ncp-ain): add Lab 10 RoCEv2 telemetry runbook"
   git push
   ```

---

## 3. Deploy to Vercel via GitHub

1. Update `src/data/profile.js` with your real name, GitHub repo link, and LinkedIn URL.
2. Push to a public GitHub repo:
   ```bash
   git init && git branch -M main
   git add . && git commit -m "feat: modular NVIDIA AI Factory portfolio"
   git remote add origin git@github.com:YOUR_USERNAME/nvidia-ai-factory-portfolio.git
   git push -u origin main
   ```
3. Import the repo at **vercel.com/new** (Vercel automatically reads `vercel.json` -> Framework: `Vite`, Build: `npm run build`, Output: `dist`).
4. Once Vercel gives you your production domain (e.g. `https://your-portfolio.vercel.app`), update `<meta property="og:image" content="https://your-portfolio.vercel.app/og-preview.png" />` in `index.html` and `liveUrl` in `src/data/profile.js` so LinkedIn renders your preview card cleanly.
