import type { GPU } from '../types';
export const gpus: GPU[] = [
  { id: 'gt1030', name: 'NVIDIA GT 1030 2GB', tdp: 30, vram: 2, price: 180 },
  { id: 'rx580', name: 'AFOX Radeon RX 580 8GB', tdp: 185, vram: 8, price: 290 },
  { id: 'gtx1650', name: 'NVIDIA GTX 1650 4GB', tdp: 75, vram: 4, price: 380 },
  { id: 'rtx3050', name: 'NVIDIA RTX 3050 8GB', tdp: 130, vram: 8, price: 650 },
  { id: 'rtx3060', name: 'NVIDIA RTX 3060 12GB', tdp: 170, vram: 12, price: 850 },
  { id: 'rx6600', name: 'AMD Radeon RX 6600 8GB', tdp: 132, vram: 8, price: 800 },
  { id: 'rtx4060', name: 'NVIDIA RTX 4060 8GB', tdp: 115, vram: 8, price: 1200 },
  { id: 'rtx4060ti', name: 'NVIDIA RTX 4060 Ti 16GB', tdp: 165, vram: 16, price: 1750 },
  { id: 'rtx4070s', name: 'NVIDIA RTX 4070 Super', tdp: 220, vram: 12, price: 2500 },
  { id: 'rx7800xt', name: 'AMD Radeon RX 7800 XT', tdp: 263, vram: 16, price: 2400 },
  { id: 'rtx4080s', name: 'NVIDIA RTX 4080 Super', tdp: 320, vram: 16, price: 4200 },
  { id: 'rtx4090', name: 'NVIDIA RTX 4090 24GB', tdp: 450, vram: 24, price: 7000 },
];