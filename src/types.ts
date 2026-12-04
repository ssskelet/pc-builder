export type Socket = 'AM4' | 'AM5' | 'LGA1700' | 'LGA1200' | 'LGA2011';
export type RamType = 'DDR4' | 'DDR5';
export type StorageType = 'M2' | 'SATA' | 'HDD';

export interface BasePart { id: string; name: string; price: number; }
export interface CPU extends BasePart { socket: Socket; tdp: number; cores: number; threads: number; frequency: number; }
export interface Motherboard extends BasePart { socket: Socket; ramType: RamType; formFactor: 'ATX' | 'mATX' | 'ITX'; m2Slots: number; sataPorts: number; }
export interface GPU extends BasePart { tdp: number; vram: number; }
export interface RAM extends BasePart { type: RamType; capacity: number; sticks: number; frequency: number; }
export interface PSU extends BasePart { wattage: number; efficiency: '80+' | 'Bronze' | 'Gold' | 'Platinum'; modular: boolean; }
export interface Storage extends BasePart { type: StorageType; interface: 'NVMe' | 'SATA'; capacity: number; }

export interface Build {
  socket?: Socket;
  motherboard?: Motherboard;
  cpu?: CPU;
  gpu?: GPU;
  ram?: RAM;
  psu?: PSU;
  storage: Storage[];
}