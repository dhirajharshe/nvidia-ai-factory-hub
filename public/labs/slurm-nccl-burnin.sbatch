#!/bin/bash
# NCP-AII Lab 05: Multi-Node Slurm + Pyxis/Enroot GPUDirect RDMA NCCL Burn-In
#SBATCH --job-name=nccl-allreduce-burnin
#SBATCH --nodes=4
#SBATCH --ntasks-per-node=8
#SBATCH --gpus-per-node=8
#SBATCH --cpus-per-task=16
#SBATCH --exclusive
#SBATCH --output=nccl_burnin_%j.log

export NCCL_DEBUG=INFO
export NCCL_IB_HCA=mlx5_0,mlx5_1,mlx5_2,mlx5_3,mlx5_4,mlx5_5,mlx5_6,mlx5_7
export NCCL_NET_GDR_LEVEL=PIX
export NCCL_CROSS_NIC=0

srun --mpi=pmix \
  --container-image=nvcr.io/nvidia/pytorch:24.09-py3 \
  /usr/local/bin/all_reduce_perf -b 8M -e 16G -f 2 -g 1
