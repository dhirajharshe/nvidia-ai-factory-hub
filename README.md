# NVIDIA AI Factory Reference Hub

Interactive architecture reference, simulated CLI workspace, and starter IaC manifests covering the **NCA-AIIO**, **NCP-AII**, and **NCP-AIN** certification tracks.

## What's Included

* **Blueprint & Rail-Optimized Topology:** Interactive SVG architecture diagram (Quantum-2 InfiniBand / Spectrum-X Ethernet, Rail-aligned leaf switches, and DGX/HGX NVSwitch nodes) with tier-level command references.
* **Simulated & Reference Lab Runbooks:** Structured workflows across AI Infrastructure Operations (`NCA-AIIO`), Deployment (`NCP-AII`), and High-Speed Fabrics (`NCP-AIN`).
* **Diagnostic CLI Simulator:** Browser-based shell presets for `nvidia-smi`, `dcgmi`, `ibstat`, `nv show`, and `netq` troubleshooting drills.
* **Day-2 Troubleshooting Drills:** Scenario-based multiple-choice checks with technical rationales.
* **Starter IaC Manifests (`public/labs/`):** Raw Kubernetes GPU/Network Operator YAML, DCGM Prometheus rules, Spectrum-X NVUE Ansible playbook, and Slurm NCCL burn-in scripts.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Notes

All runbooks, CLI outputs, and manifests are reference and simulator-based study materials compiled from public NVIDIA documentation.
