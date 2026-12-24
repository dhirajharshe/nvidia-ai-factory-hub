export const certificationBlueprints = [
  {
    code: 'NCA-AIIO',
    level: 'Associate',
    accent: 'lime',
    title: 'AI Infrastructure & Operations',
    summary: 'Foundational AI data center architecture, Kubernetes/Slurm orchestration, MIG partitioning & DCGM observability.',
    domains: [
      { name: 'AI Compute, NVLink & MIG Concepts', weight: 38 },
      { name: 'Cluster Orchestration (GPU Operator / Slurm)', weight: 34 },
      { name: 'DCGM Telemetry, XIDs & Day-2 Monitoring', weight: 28 },
    ],
  },
  {
    code: 'NCP-AII',
    level: 'Professional',
    accent: 'sky',
    title: 'AI Infrastructure Deployment',
    summary: 'Bare-metal DGX/HGX bring-up, BMC/Redfish firmware lifecycle, BlueField-3 DPU modes, BCM & burn-in validation.',
    domains: [
      { name: 'Physical Bring-Up, Power/Cooling & BMC/Redfish', weight: 32 },
      { name: 'Base Command Manager, Slurm/Pyxis & Storage', weight: 36 },
      { name: 'DCGM Level-3 Diagnostics, NCCL & RMA Triage', weight: 32 },
    ],
  },
  {
    code: 'NCP-AIN',
    level: 'Professional',
    accent: 'purple',
    title: 'AI Networking & High-Speed Fabrics',
    summary: 'Quantum-2 InfiniBand (UFM, OpenSM, PKeys) & Spectrum-X Ethernet (Cumulus NVUE, lossless RoCEv2, Adaptive Routing).',
    domains: [
      { name: 'Rail-Optimized East-West Fabric Architecture', weight: 30 },
      { name: 'InfiniBand UFM, OpenSM & Spectrum-X NVUE QoS', weight: 40 },
      { name: 'GPUDirect RDMA, Network Operator & WJH/FEC', weight: 30 },
    ],
  },
];

export const architectureLayers = {
  spine: {
    badge: 'NCP-AIN • Spine Layer',
    title: 'Non-Blocking Quantum-2 IB / Spectrum-4 Spine Tier',
    description:
      'Provides full bisection bandwidth across all Rail Leaf groups. On InfiniBand, OpenSM / UFM computes deadlock-free adaptive routing (AR) tables; on Spectrum-X Ethernet, packet-spraying Adaptive Routing + ECN markings prevent elephant-flow hash collisions during multi-node LLM All-Reduce.',
    commands: `ibdiagnet --routing                       # Verify IB credit-loop-free routing
nv set router adaptive-routing enable on  # Enable Spectrum-X Adaptive Routing`,
  },
  rail: {
    badge: 'NCP-AIN • Rail Leaf Tier',
    title: 'Rail-Aligned ToR / Leaf Switches (Rails 0 through 7)',
    description:
      'Instead of connecting all 8 NICs of one server to the same ToR switch, NIC i of every node connects to Rail i Leaf Switch. Same-rank collective exchanges traverse a single Leaf switch hop without touching the Spine tier unless crossing pod boundaries.',
    commands: `nv set qos roce mode lossless             # Enable PFC prio 3 + ECN
netq show wjh drop                        # Inspect What Just Happened ASIC drops`,
  },
  node: {
    badge: 'NCP-AII • Compute Node & PIX Affinity',
    title: 'DGX / HGX Node: 1:1 GPU-to-NIC PCIe Switch (PIX) Pairing',
    description:
      'Each GPU shares an internal PCIe Gen5 switch directly with its dedicated ConnectX-7 / SuperNIC. GPUDirect RDMA (nvidia-peermem / DMA-BUF) transfers tensors directly between GPU HBM3 and the NIC without bouncing through host CPU RAM or crossing NUMA sockets (SYS).',
    commands: `nvidia-smi topo -m                        # Verify PIX between GPUi and mlx5_i
dcgmi diag -r 3                           # Full hardware & PCIe/NVLink stress test`,
  },
  nvlink: {
    badge: 'NCA-AIIO & NCP-AII • NVSwitch Domain',
    title: 'Intra-Node 4th/5th-Gen NVLink & NVSwitch Mesh',
    description:
      'Connects all 8 GPUs inside the node in an all-to-all non-blocking domain (900 GB/s per H100, 1.8 TB/s per B200). Cross-rail collective traffic moves across NVLink inside the node first, then exits out the target Rail NIC—minimizing Spine traversal.',
    commands: `nvidia-smi nvlink -s                      # Check active NVLink lanes & speed
nvidia-smi nvlink -e                      # Inspect replay/CRC error counters`,
  },
};
