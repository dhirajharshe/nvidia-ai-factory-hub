export const ncaAiioLabs = [
  {
    id: 'aiio-01',
    track: 'NCA-AIIO',
    title: 'Lab 01: Kubernetes GPU Operator & Mixed MIG Partitioning',
    artifactUrl: '/labs/gpu-operator-mig.yaml',
    objective:
      'Partition H100/A100 GPUs 0-3 into isolated Multi-Instance GPU slices (4x 1g.10gb + 1x 3g.40gb) for multi-tenant inference while keeping GPUs 4-7 whole for fine-tuning.',
    steps: [
      'Verify Helm deployment of NVIDIA GPU Operator pods in gpu-operator namespace.',
      'Create custom mig-parted ConfigMap defining mixed inference/training profiles.',
      'Label worker node with nvidia.com/mig.config=inference-mixed-h100 and monitor mig-manager reconciliation.',
      'Confirm nvidia.com/mig-1g.10gb and nvidia.com/mig-3g.40gb allocatable resources on node spec.',
    ],
    code: `kubectl label nodes dgx-worker-01 nvidia.com/mig.config=inference-mixed-h100 --overwrite
kubectl get nodes dgx-worker-01 -o jsonpath='{.status.allocatable}' | tr ',' '\n' | grep nvidia

# Host-level verification via nvidia-smi:
nvidia-smi mig -lgi
nvidia-smi -L`,
  },
  {
    id: 'aiio-02',
    track: 'NCA-AIIO',
    title: 'Lab 02: DCGM Exporter Telemetry, XID Triage & Automated Node Drain',
    artifactUrl: '/labs/dcgm-prometheus-rules.yaml',
    objective:
      'Scrape GPU SM occupancy, HBM temperature, NVLink CRC errors, and XID events into Prometheus and automatically cordon nodes exhibiting Double-Bit ECC (XID 48) or Fallen-Off-Bus (XID 79).',
    steps: [
      'Verify dcgm-exporter DaemonSet metrics endpoint (:9400/metrics).',
      'Deploy PrometheusRule alerting on DCGM_FI_DEV_ECC_DBE_VOL_TOTAL > 0 and critical XIDs (48, 74, 79).',
      'Inspect retired pages / row-remapping status via nvidia-smi -q -d PAGE_RETIREMENT,REMAPPED_ROWS.',
      'Cordon node prior to resetting GPU or scheduling hardware maintenance.',
    ],
    code: `curl -s http://localhost:9400/metrics | grep -E "DCGM_FI_DEV_(XID_ERRORS|ECC_DBE_VOL_TOTAL|GPU_TEMP)"

# Check HBM3 Row Remapper health on suspect GPU:
nvidia-smi -i 2 -q -d REMAPPED_ROWS

# Quarantine unhealthy worker in Kubernetes:
kubectl cordon dgx-worker-01`,
  },
  {
    id: 'aiio-03',
    track: 'NCA-AIIO',
    title: 'Lab 03: GPUDirect Storage (GDS) Verification with gdsio',
    artifactUrl: null,
    objective:
      'Bypass host CPU page-cache bounce buffers by validating direct DMA transfers from NVMe-oF / parallel filesystem storage straight into GPU HBM.',
    steps: [
      'Confirm nvidia_fs kernel module is loaded alongside nvme-rdma.',
      'Run gdscheck -p to verify cuFile compatibility and IOMMU/ACS settings (ACS disabled on PCIe switches).',
      'Benchmark direct GDS transfer throughput (-x 0) vs CPU bounce-buffer path (-x 2) using gdsio.',
    ],
    code: `lsmod | grep nvidia_fs
/usr/local/cuda/gds/tools/gdscheck -p

# Benchmark 32 GiB read directly into GPU 0 HBM via GDS (-x 0):
/usr/local/cuda/gds/tools/gdsio -f /mnt/lustre/dataset.bin -d 0 -w 8 -s 32G -i 1M -x 0 -I 0`,
  },
];
