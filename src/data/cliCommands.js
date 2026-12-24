export const cliCommands = [
  {
    cmd: 'nvidia-smi topo -m',
    track: 'NCP-AII',
    desc: 'GPU-to-NIC PCIe & NVLink affinity matrix',
    insight:
      'Look for PIX between each GPUi and its paired NIC mlx5_i (single PCIe switch hop) and NV18 across all 8 GPUs. If GPU0 talks to mlx5_0 across SYS (CPU NUMA interconnect), GPUDirect RDMA throughput drops sharply.',
    output: `        GPU0    GPU1    GPU2    GPU3    GPU4    GPU5    GPU6    GPU7    NIC0    NIC1    NIC2    NIC3    CPU Affinity    NUMA Affinity
GPU0     X      NV18    NV18    NV18    NV18    NV18    NV18    NV18    PIX     NODE    NODE    NODE    0-55,112-167    0
GPU1    NV18     X      NV18    NV18    NV18    NV18    NV18    NV18    NODE    PIX     NODE    NODE    0-55,112-167    0
GPU2    NV18    NV18     X      NV18    NV18    NV18    NV18    NV18    NODE    NODE    PIX     NODE    0-55,112-167    0
GPU3    NV18    NV18    NV18     X      NV18    NV18    NV18    NV18    NODE    NODE    NODE    PIX     0-55,112-167    0
GPU4    NV18    NV18    NV18    NV18     X      NV18    NV18    NV18    SYS     SYS     SYS     SYS     56-111,168-223  1

Legend:
  PIX  = Connection traversing at most a single PCIe bridge (Optimal GPUDirect RDMA)
  NODE = Connection traversing PCIe + interconnect between PCIe Host Bridges within a NUMA node
  SYS  = Connection traversing SMP interconnect (UPI/XGMI) between NUMA nodes
  NV18 = Bonded 18x 4th-Gen NVLink connections (900 GB/s bidirectional)`,
  },
  {
    cmd: 'nvidia-smi mig -lgi',
    track: 'NCA-AIIO',
    desc: 'List active Multi-Instance GPU (MIG) instances',
    insight:
      'MIG physically partitions SMs, L2 cache, memory controllers, and crossbar paths—providing hardware fault and QoS isolation (unlike time-slicing, which shares memory and fault domains).',
    output: `+----------------------------------------------------+
| GPU instances:                                     |
| GPU   Name             Profile  Instance   Placement|
|                          ID       ID       Start:Size|
|====================================================|
|   0  MIG 3g.40gb         9        1          0:4   |
|   0  MIG 1g.10gb        19        7          4:1   |
|   0  MIG 1g.10gb        19        8          5:1   |
|   0  MIG 1g.10gb        19        9          6:1   |
|   0  MIG 1g.10gb        19       10          7:1   |
+----------------------------------------------------+`,
  },
  {
    cmd: 'dcgmi diag -r 3',
    track: 'NCP-AII',
    desc: 'Execute DCGM Level-3 acceptance stress suite',
    insight:
      'Level 1 checks basic driver state (~seconds); Level 2 checks integration (~2 min); Level 3 runs full thermal, power, HBM memory, PCIe, and NVLink stress validation (~15-20 min) before production acceptance.',
    output: `Successfully ran diagnostic for group.
+---------------------------+------------------------------------------------+
| Diagnostic                | Result                                         |
+===========================+================================================+
|-----  Deployment  --------+------------------------------------------------|
| Blacklist                 | Pass                                           |
| NVML Library              | Pass                                           |
| CUDA Main Library         | Pass                                           |
|-----  Integration  -------+------------------------------------------------|
| PCIe                      | Pass - All GPUs achieved Gen5 x16 (<0.1% replay)|
|-----  Hardware  ----------+------------------------------------------------|
| GPU Memory                | Pass - 0 DBE ECC, 0 pending row remaps         |
|-----  Stress  ------------+------------------------------------------------|
| SM Stress                 | Pass - 67.4 TFLOPS FP64 sustained              |
| Targeted Power            | Pass - 698W sustained within TDP envelope      |
| NVBandwidth               | Pass - 864.2 GB/s intra-node NVSwitch mesh     |
+---------------------------+------------------------------------------------+`,
  },
  {
    cmd: 'ibstat',
    track: 'NCP-AIN',
    desc: 'Inspect InfiniBand HCA port state, rate & GUIDs',
    insight:
      'Both State: Active AND Physical state: LinkUp are required. If Physical state is LinkUp but State is Initializing, the physical fiber is up—OpenSM / UFM Subnet Manager is unreachable or stopped.',
    output: `CA 'mlx5_0'
        CA type: MT4129 (ConnectX-7)
        Number of ports: 1
        Firmware version: 28.42.1000
        Port 1:
                State: Active
                Physical state: LinkUp
                Rate: 400 (NDR)
                Base lid: 42
                LMC: 0
                SM lid: 1
                Port GUID: 0x946dae0300a11001
                Link layer: InfiniBand`,
  },
  {
    cmd: 'ibdiagnet --pm_per_lane',
    track: 'NCP-AIN',
    desc: 'Fabric-wide InfiniBand BER, routing & GUID audit',
    insight:
      'ibdiagnet detects duplicate GUIDs, downshifted link speeds (e.g., HDR instead of NDR 400G), credit loops, and high symbol BER ports across the entire InfiniBand subnet.',
    output: `Running command: ibdiagnet --pm_per_lane
-I- Discovery finished: 34 Switches, 256 CAs, 512 Ports active (400G NDR)
-I- Duplicated GUIDs detection finished: 0 errors
-I- Links Width/Speed check finished: All links 4x NDR (100Gbps x 4 = 400Gbps)
-I- Credit Loops check finished: 0 credit loops detected (Adaptive Routing active)
-W- BER Check Warning: Switch 'ib-leaf-rail3' Port 18 Raw BER = 3.2e-06 (Inspect MPO fiber)
-I- Done. Summary report written to /var/tmp/ibdiagnet2/ibdiagnet2.log`,
  },
  {
    cmd: 'ufm health',
    track: 'NCP-AIN',
    desc: 'Query NVIDIA UFM Enterprise Subnet Manager & telemetry',
    insight:
      'NVIDIA UFM orchestrates OpenSM, adaptive routing, congestion control, PKey multi-tenancy, and proactive cable/BER telemetry across InfiniBand AI factories.',
    output: `UFM Enterprise Appliance v6.18.0 - HA Role: MASTER (Standby: 10.20.1.12 SYNCED)
-------------------------------------------------------------------------------
[OK] OpenSM Subnet Manager       : RUNNING (Sweep interval: 10s, 0 failed sweeps)
[OK] Sharp Aggregation Manager   : RUNNING (In-Network Collectives enabled)
[OK] IBPM / Telemetry Collector  : RUNNING (512 HCA ports streaming)
[OK] Fabric Health Score         : 99.6% (1 preventive optical BER alert on Rail 3)`,
  },
  {
    cmd: 'nv show qos roce',
    track: 'NCP-AIN',
    desc: 'Inspect Cumulus Linux NVUE lossless RoCEv2 & ECN state',
    insight:
      'Lossless RoCEv2 relies on ECN markings first (rate reduction via CNP packets) and PFC pause frames on Priority 3 as a backstop—protected by PFC Watchdog against stuck-NIC pause storms.',
    output: `                  operational   applied
----------------  ------------  --------
enable            on            on
mode              lossless      lossless
pfc-priority      3             3
ecn-min-threshold 153600 bytes  153600 bytes
ecn-max-threshold 1536000 bytes 1536000 bytes
pfc-watchdog      enabled       enabled (polling: 100ms, action: drop)`,
  },
  {
    cmd: 'netq show wjh drop',
    track: 'NCP-AIN',
    desc: 'Spectrum ASIC "What Just Happened" hardware packet drop root cause',
    insight:
      'WJH streams ASIC-level drop reasons directly from Spectrum switches—distinguishing MTU mismatches, L3 blackholes, ACL drops, or buffer congestion without packet captures.',
    output: `Matching WJH Drop Events (Last 15m):
Hostname         Ingress   Egress   Src IP        Dst IP        Proto   Drop Reason
---------------  --------  -------  ------------  ------------  ------  ------------------------------
leaf-rail2-sw01  swp14     swp49    10.102.2.14   10.102.2.31   UDP/4791 L3 MTU Exceeded (9216 > 1500 on swp49)

Action: Set 'nv set interface swp49 link mtu 9216' and 'nv config apply' on uplink.`,
  },
  {
    cmd: 'mst status -v',
    track: 'NCP-AII',
    desc: 'Enumerate ConnectX-7 NICs & BlueField-3 DPUs on PCIe bus',
    insight:
      'mst status -v maps PCIe BDF addresses to Linux RDMA device names (mlx5_X) and netdevs—used prior to flashing firmware with mlxfwmanager or changing DPU mode with mlxconfig.',
    output: `PCI devices:
------------
DEVICE_TYPE             MST                           PCI       RDMA    NET       NUMA
BlueField3(rev:1)       /dev/mst/mt41692_pciconf0     08:00.0   mlx5_8  enp8s0f0  0
ConnectX7(rev:0)        /dev/mst/mt4129_pciconf0      1b:00.0   mlx5_0  ib0       0
ConnectX7(rev:0)        /dev/mst/mt4129_pciconf1      3d:00.0   mlx5_1  ib1       0
ConnectX7(rev:0)        /dev/mst/mt4129_pciconf2      4e:00.0   mlx5_2  ib2       0
ConnectX7(rev:0)        /dev/mst/mt4129_pciconf3      5f:00.0   mlx5_3  ib3       0`,
  },
  {
    cmd: 'kubectl get nicclusterpolicy -o wide',
    track: 'NCA-AIIO',
    desc: 'Verify NVIDIA Network Operator RDMA readiness',
    insight:
      'GPU Operator manages GPU drivers/MIG/DCGM, while Network Operator deploys DOCA-OFED, nvidia-peermem, SR-IOV/RDMA device plugins, and Multus secondary networks for Kubernetes GPUDirect RDMA.',
    output: `NAME                 STATUS   OFED-DRIVER   NV-PEERMEM   RDMA-DEVICE-PLUGIN   MULTUS   AGE
nic-cluster-policy   Ready    Ready         Ready        Ready                Ready    14d`,
  },
];
