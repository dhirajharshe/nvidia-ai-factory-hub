export const ncpAinLabs = [
  {
    id: 'ain-01',
    track: 'NCP-AIN',
    title: 'Lab 07: InfiniBand UFM Fabric Validation, OpenSM & PKey Tenant Isolation',
    artifactUrl: null,
    objective:
      'Audit a Quantum-2 NDR 400G InfiniBand fabric with ibdiagnet, confirm Subnet Manager HA master/standby state, and isolate multi-tenant pods via Partition Keys (PKeys).',
    steps: [
      'Verify active 400 Gbps NDR link width (4x) and LinkUp physical state with ibstat / sminfo.',
      'Run ibdiagnet --pm_per_lane to catch symbol errors, duplicate GUIDs, or credit loops.',
      'Define tenant PKey (e.g., 0x001a) in UFM REST API / partitions.conf so untrusted tenant pods cannot RDMA-read across partitions.',
    ],
    code: `sminfo
ibdiagnet -o /var/tmp/ibdiagnet2 --routing --pm_per_lane

# OpenSM / UFM PKey partition definition:
# Default=0x7fff, ipoib, rate=10 : ALL=limited;
# TenantA=0x001a, ipoib, rate=10, defmember=full : 0x946dae0300a11001, 0x946dae0300a11002;`,
  },
  {
    id: 'ain-02',
    track: 'NCP-AIN',
    title: 'Lab 08: Spectrum-X Lossless RoCEv2, PFC Watchdog & Adaptive Routing (NVUE)',
    artifactUrl: '/labs/spectrum-x-nvue-playbook.yaml',
    objective:
      'Configure NVIDIA Spectrum-4 switches running Cumulus Linux NVUE for lossless RoCEv2 (PFC on Priority 3 + ECN), PFC deadlock watchdog, and Spectrum-X Adaptive Routing.',
    steps: [
      'Enable lossless RoCE mode via nv set qos roce mode lossless (auto-configures ECN RED thresholds + PFC prio 3).',
      'Enable PFC Watchdog (100ms polling) to prevent stuck NIC pause-frame storms from locking a rail switch.',
      'Enable Adaptive Routing and verify DSCP-to-Priority trust + MTU 9216 end-to-end.',
    ],
    code: `nv set qos roce enable on
nv set qos roce mode lossless
nv set qos pfc-watchdog state enabled
nv set qos pfc-watchdog polling-interval 100
nv set router adaptive-routing enable on
nv set interface swp1-64 link mtu 9216
nv config diff
nv config apply -y`,
  },
  {
    id: 'ain-03',
    track: 'NCP-AIN',
    title: 'Lab 09: Kubernetes NVIDIA Network Operator & GPUDirect RDMA Secondary Networks',
    artifactUrl: '/labs/network-operator-nicclusterpolicy.yaml',
    objective:
      'Deploy NicClusterPolicy with DOCA-OFED, nvidia-peermem, RDMA Shared Device Plugin / SR-IOV, and Multus IPoIB/Macvlan networks for containerized multi-node training.',
    steps: [
      'Apply NicClusterPolicy CRD deploying doca-driver, nv-peer-mem, and k8s-rdma-shared-dev-plugin.',
      'Verify nvidia_peermem module is loaded on workers (lsmod | grep nvidia_peermem).',
      'Request rdma/rdma_shared_device_a alongside nvidia.com/gpu in training Pod manifest and validate ib_write_bw -a --use_cuda=0.',
    ],
    code: `kubectl get nicclusterpolicy nic-cluster-policy
kubectl -n nvidia-network-operator get pods

# Inside GPU + RDMA Pod: verify GPUDirect RDMA zero-copy bandwidth
ib_write_bw -d mlx5_0 --use_cuda=0 -a -F --report_gbits`,
  },
];
