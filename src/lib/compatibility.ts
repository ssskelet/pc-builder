import type { CPU, GPU, Motherboard, PSU, RAM, Storage, Build } from '../types';

const SYSTEM_OVERHEAD = 100;

export const motherboardsFor = (boards: Motherboard[], socket?: string) => socket ? boards.filter(b => b.socket === socket) : [];
export const cpusFor = (cpus: CPU[], socket?: string) => socket ? cpus.filter(c => c.socket === socket) : [];
export const ramsFor = (rams: RAM[], board?: Motherboard) => board ? rams.filter(r => r.type === board.ramType) : [];
export const isRecommendedRAM = (r: RAM) => r.capacity >= 32;

export function recommendedGPUs(gpus: GPU[], cpu?: CPU): Set<string> {
  if (!cpu) return new Set();
  return new Set(gpus.filter(g => g.price >= cpu.price * 0.5 && g.price <= cpu.price * 3).sort((a, b) => b.price - a.price).slice(0, 3).map(g => g.id));
}

export function powerDraw(build: Build) {
  const total = SYSTEM_OVERHEAD + (build.cpu?.tdp ?? 0) + (build.gpu?.tdp ?? 0);
  return { total, minPsu: Math.ceil(total / 50) * 50, recommendedPsu: Math.ceil((total * 1.3) / 50) * 50 };
}

export const psusFor = (psus: PSU[], minWatt: number) => psus.filter(p => p.wattage >= minWatt).sort((a, b) => a.wattage - b.wattage);
export const storageFor = (all: Storage[], board?: Motherboard) => board ? all.filter(s => (s.type === 'M2' ? board.m2Slots > 0 : true)) : [];

export function canAddStorage(build: Build, candidate: Storage): boolean {
  const board = build.motherboard;
  if (!board) return false;
  if (candidate.type === 'M2') return build.storage.filter(s => s.type === 'M2').length < board.m2Slots;
  return build.storage.filter(s => s.type !== 'M2').length < board.sataPorts;
}

export const totalPrice = (b: Build) =>
  (b.motherboard?.price ?? 0) + (b.cpu?.price ?? 0) + (b.gpu?.price ?? 0) +
  (b.ram?.price ?? 0) + (b.psu?.price ?? 0) + b.storage.reduce((s, x) => s + x.price, 0);