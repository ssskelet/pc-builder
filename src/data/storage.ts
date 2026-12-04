import type { Storage } from '../types';
export const storage: Storage[] = [
  { id: 'hdd-1tb', name: 'WD Blue 1TB HDD', type: 'HDD', interface: 'SATA', capacity: 1000, price: 150 },
  { id: 'hdd-2tb', name: 'Seagate Barracuda 2TB', type: 'HDD', interface: 'SATA', capacity: 2000, price: 250 },
  { id: 'hdd-4tb', name: 'Toshiba 4TB HDD', type: 'HDD', interface: 'SATA', capacity: 4000, price: 450 },
  { id: 'sata-480', name: 'Kingston A400 480GB', type: 'SATA', interface: 'SATA', capacity: 480, price: 140 },
  { id: 'sata-1tb', name: 'Crucial BX500 1TB', type: 'SATA', interface: 'SATA', capacity: 1000, price: 250 },
  { id: 'm2-500', name: 'Kingston NV2 500GB NVMe', type: 'M2', interface: 'NVMe', capacity: 500, price: 180 },
  { id: 'm2-1tb', name: 'Samsung 980 1TB NVMe', type: 'M2', interface: 'NVMe', capacity: 1000, price: 350 },
  { id: 'm2-2tb', name: 'WD Black SN850X 2TB', type: 'M2', interface: 'NVMe', capacity: 2000, price: 750 },
  { id: 'm2-4tb', name: 'Samsung 990 Pro 4TB', type: 'M2', interface: 'NVMe', capacity: 4000, price: 1600 },
];