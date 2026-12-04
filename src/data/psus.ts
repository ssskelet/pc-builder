import type { PSU } from '../types';
export const psus: PSU[] = [
  { id: 'psu-400', name: 'Aerocool 400W', wattage: 400, efficiency: '80+', modular: false, price: 120 },
  { id: 'psu-500', name: 'DeepCool 500W', wattage: 500, efficiency: '80+', modular: false, price: 180 },
  { id: 'psu-650', name: 'Cougar VTE X2 650W', wattage: 650, efficiency: 'Bronze', modular: false, price: 280 },
  { id: 'psu-750', name: 'be quiet! Pure Power 750W', wattage: 750, efficiency: 'Gold', modular: true, price: 550 },
  { id: 'psu-850', name: 'Corsair RM850x 850W', wattage: 850, efficiency: 'Gold', modular: true, price: 750 },
  { id: 'psu-1000', name: 'MSI MPG 1000W', wattage: 1000, efficiency: 'Gold', modular: true, price: 1050 },
  { id: 'psu-1200', name: 'Seasonic Prime 1200W', wattage: 1200, efficiency: 'Platinum', modular: true, price: 1800 },
];