import type { CPU } from '../types';
export const cpus: CPU[] = [
  // LGA2011 (Xeon)
  { id: 'xeon-2620v3', name: 'Intel Xeon E5-2620 v3', socket: 'LGA2011', tdp: 85, cores: 6, threads: 12, frequency: 2.4, price: 80 },
  { id: 'xeon-2660v3', name: 'Intel Xeon E5-2660 v3', socket: 'LGA2011', tdp: 105, cores: 10, threads: 20, frequency: 2.6, price: 110 },
  { id: 'xeon-2670v3', name: 'Intel Xeon E5-2670 v3', socket: 'LGA2011', tdp: 120, cores: 12, threads: 24, frequency: 2.3, price: 140 },
  { id: 'xeon-2690v3', name: 'Intel Xeon E5-2690 v3', socket: 'LGA2011', tdp: 135, cores: 12, threads: 24, frequency: 2.6, price: 190 },

  // LGA1200 (Intel 10/11 gen)
  { id: 'i3-10100f', name: 'Intel Core i3-10100F', socket: 'LGA1200', tdp: 65, cores: 4, threads: 8, frequency: 3.6, price: 180 },
  { id: 'i5-10400f', name: 'Intel Core i5-10400F', socket: 'LGA1200', tdp: 65, cores: 6, threads: 12, frequency: 2.9, price: 260 },
  { id: 'i5-11400f', name: 'Intel Core i5-11400F', socket: 'LGA1200', tdp: 65, cores: 6, threads: 12, frequency: 2.6, price: 320 },
  { id: 'i7-10700k', name: 'Intel Core i7-10700K', socket: 'LGA1200', tdp: 125, cores: 8, threads: 16, frequency: 3.8, price: 550 },
  { id: 'i9-10900k', name: 'Intel Core i9-10900K', socket: 'LGA1200', tdp: 125, cores: 10, threads: 20, frequency: 3.7, price: 750 },

  // AM4 (Ryzen 3000/5000)
  { id: 'r3-3200g', name: 'AMD Ryzen 3 3200G', socket: 'AM4', tdp: 65, cores: 4, threads: 4, frequency: 3.6, price: 180 },
  { id: 'r5-3600', name: 'AMD Ryzen 5 3600', socket: 'AM4', tdp: 65, cores: 6, threads: 12, frequency: 3.6, price: 240 },
  { id: 'r5-5600', name: 'AMD Ryzen 5 5600', socket: 'AM4', tdp: 65, cores: 6, threads: 12, frequency: 3.5, price: 320 },
  { id: 'r7-5700x', name: 'AMD Ryzen 7 5700X', socket: 'AM4', tdp: 65, cores: 8, threads: 16, frequency: 3.4, price: 450 },
  { id: 'r7-5800x3d', name: 'AMD Ryzen 7 5800X3D', socket: 'AM4', tdp: 105, cores: 8, threads: 16, frequency: 3.4, price: 800 },
  { id: 'r9-5950x', name: 'AMD Ryzen 9 5950X', socket: 'AM4', tdp: 105, cores: 16, threads: 32, frequency: 3.4, price: 1100 },

  // LGA1700 (Intel 12/13/14 gen)
  { id: 'i3-12100f', name: 'Intel Core i3-12100F', socket: 'LGA1700', tdp: 58, cores: 4, threads: 8, frequency: 3.3, price: 250 },
  { id: 'i5-12400f', name: 'Intel Core i5-12400F', socket: 'LGA1700', tdp: 65, cores: 6, threads: 12, frequency: 2.5, price: 380 },
  { id: 'i5-13600k', name: 'Intel Core i5-13600K', socket: 'LGA1700', tdp: 125, cores: 14, threads: 20, frequency: 3.5, price: 750 },
  { id: 'i7-13700k', name: 'Intel Core i7-13700K', socket: 'LGA1700', tdp: 125, cores: 16, threads: 24, frequency: 3.4, price: 1150 },
  { id: 'i9-14900k', name: 'Intel Core i9-14900K', socket: 'LGA1700', tdp: 125, cores: 24, threads: 32, frequency: 3.2, price: 1850 },

  // AM5 (Ryzen 7000/9000)
  { id: 'r5-7600', name: 'AMD Ryzen 5 7600', socket: 'AM5', tdp: 65, cores: 6, threads: 12, frequency: 3.8, price: 680 },
  { id: 'r7-7800x3d', name: 'AMD Ryzen 7 7800X3D', socket: 'AM5', tdp: 120, cores: 8, threads: 16, frequency: 4.2, price: 1450 },
  { id: 'r9-7950x', name: 'AMD Ryzen 9 7950X', socket: 'AM5', tdp: 170, cores: 16, threads: 32, frequency: 4.5, price: 2000 },
  { id: 'r7-9800x3d', name: 'AMD Ryzen 7 9800X3D', socket: 'AM5', tdp: 120, cores: 8, threads: 16, frequency: 4.7, price: 2200 },
];