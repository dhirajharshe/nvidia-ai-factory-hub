export const ncpAiiLabs = [
  {
    id: 'aii-01',
    track: 'NCP-AII',
    title: 'Lab 04: Bare-Metal Out-of-Band Redfish Firmware Audit & BlueField-3 DPU Mode',
    artifactUrl: null,
    objective:
      'Audit BMC/BIOS/CEC firmware baselines out-of-band via Redfish API and switch BlueField-3 DPUs between DPU (Embedded Arm) Mode and NIC Mode using mlxconfig.',
    steps: [
      'Query BMC Redfish FirmwareInventory endpoint over HTTPS to verify fleet consistency.',
      'Start MST driver (mst start) and enumerate PCIe addresses of ConnectX-7 and BlueField-3 devices.',
      'Query INTERNAL_CPU_MODEL on BlueField-3 and apply cold power-cycle (ipmitool chassis power cycle) for firmware activation.',
    ],
    code: `curl -sk -u admin:$BMC_PASS https://10.20.0.101/redfish/v1/UpdateService/FirmwareInventory | jq '.Members[]'

# Inspect & switch BlueField-3 DPU operating mode:
mst start && mst status -v
mlxconfig -d /dev/mst/mt41692_pciconf0 q | grep INTERNAL_CPU_MODEL
mlxconfig -y -d /dev/mst/mt41692_pciconf0 s INTERNAL_CPU_MODEL=1`,
  },
  {
    id: 'aii-02',
    track: 'NCP-AII',
    title: 'Lab 05: Multi-Node Slurm + Pyxis/Enroot & NCCL All-Reduce Burn-In',
    artifactUrl: '/labs/slurm-nccl-burnin.sbatch',
    objective:
      'Validate cgroup GPU isolation in Slurm, launch rootless NGC PyTorch containers via Pyxis/Enroot, and verify >360 GB/s busbw across 4x 8-GPU H100 nodes.',
    steps: [
      'Confirm gres.conf maps each GPU to its local NUMA socket and NIC Core affinity.',
      'Execute DCGM Level-3 diagnostic (dcgmi diag -r 3) across candidate nodes prior to cluster acceptance.',
      'Run multi-node nccl-tests all_reduce_perf with NCCL_NET_GDR_LEVEL=PIX and verify zero PCIe/SYS fallbacks.',
    ],
    code: `dcgmi diag -r 3

srun --nodes=4 --ntasks-per-node=8 --gpus-per-node=8 \
  --container-image=nvcr.io/nvidia/pytorch:24.09-py3 \
  bash -c "NCCL_DEBUG=INFO NCCL_NET_GDR_LEVEL=PIX all_reduce_perf -b 8M -e 16G -f 2 -g 1"`,
  },
  {
    id: 'aii-03',
    track: 'NCP-AII',
    title: 'Lab 06: Physical Optical Transceiver DOM, FEC & Link Flap Triage',
    artifactUrl: null,
    objective:
      'Differentiate dirty MPO-12 fiber end-faces from failing OSFP transceivers by inspecting optical Rx power, pre-FEC BER, and uncorrectable RS-FEC codewords via mlxlink.',
    steps: [
      'Run mlxlink -d mlx5_0 -m -c -e to inspect Module DOM temperatures, Rx optical dBm, and FEC histograms.',
      'Verify Pre-FEC Raw BER is well below the 1e-5 RS-FEC threshold and Effective Errors = 0.',
      'Clean/re-seat MPO fiber connectors if single-lane Rx power drops below -8 dBm before replacing OSFP module.',
    ],
    code: `mlxlink -d mlx5_0 -m -c -e

# Key acceptance thresholds:
# State                        : Active
# Speed                        : IB-NDR (400Gb/s) / 400GBASE-SR4
# Effective Physical Errors    : 0
# Raw Physical BER             : < 1e-9 (Healthy; >1e-5 risks post-FEC symbol drops)`,
  },
];
