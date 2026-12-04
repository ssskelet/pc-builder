import type { Motherboard } from '../types';
export const motherboards: Motherboard[] = [
  // LGA2011
  { id: 'x99-huanan', name: 'Huananzhi X99-F8', socket: 'LGA2011', ramType: 'DDR4', formFactor: 'ATX', m2Slots: 2, sataPorts: 6, price: 250 },
  { id: 'x99-asus', name: 'ASUS X99-A II', socket: 'LGA2011', ramType: 'DDR4', formFactor: 'ATX', m2Slots: 1, sataPorts: 8, price: 450 },

  // LGA1200
  { id: 'h410', name: 'MSI H410M PRO', socket: 'LGA1200', ramType: 'DDR4', formFactor: 'mATX', m2Slots: 1, sataPorts: 4, price: 180 },
  { id: 'b460', name: 'ASUS PRIME B460M-A', socket: 'LGA1200', ramType: 'DDR4', formFactor: 'mATX', m2Slots: 2, sataPorts: 6, price: 250 },
  { id: 'b560', name: 'Gigabyte B560M AORUS', socket: 'LGA1200', ramType: 'DDR4', formFactor: 'mATX', m2Slots: 2, sataPorts: 6, price: 350 },
  { id: 'z490', name: 'MSI MPG Z490 Gaming', socket: 'LGA1200', ramType: 'DDR4', formFactor: 'ATX', m2Slots: 2, sataPorts: 6, price: 480 },

  // AM4
  { id: 'a320', name: 'ASRock A320M-HDV', socket: 'AM4', ramType: 'DDR4', formFactor: 'mATX', m2Slots: 1, sataPorts: 4, price: 150 },
  { id: 'b450', name: 'MSI B450 Tomahawk MAX', socket: 'AM4', ramType: 'DDR4', formFactor: 'ATX', m2Slots: 1, sataPorts: 6, price: 280 },
  { id: 'b550', name: 'Gigabyte B550 AORUS Elite', socket: 'AM4', ramType: 'DDR4', formFactor: 'ATX', m2Slots: 2, sataPorts: 6, price: 420 },
  { id: 'x570', name: 'ASUS TUF X570-Plus', socket: 'AM4', ramType: 'DDR4', formFactor: 'ATX', m2Slots: 2, sataPorts: 8, price: 550 },

  // LGA1700
  { id: 'h610', name: 'ASUS Prime H610M', socket: 'LGA1700', ramType: 'DDR4', formFactor: 'mATX', m2Slots: 1, sataPorts: 4, price: 220 },
  { id: 'b660', name: 'MSI PRO B660M-A', socket: 'LGA1700', ramType: 'DDR4', formFactor: 'mATX', m2Slots: 2, sataPorts: 6, price: 350 },
  { id: 'b760-d5', name: 'Gigabyte B760M DS3H (DDR5)', socket: 'LGA1700', ramType: 'DDR5', formFactor: 'mATX', m2Slots: 2, sataPorts: 4, price: 480 },
  { id: 'z790', name: 'MSI MPG Z790 EDGE', socket: 'LGA1700', ramType: 'DDR5', formFactor: 'ATX', m2Slots: 4, sataPorts: 6, price: 950 },

  // AM5
  { id: 'a620', name: 'ASRock A620M-HDV', socket: 'AM5', ramType: 'DDR5', formFactor: 'mATX', m2Slots: 1, sataPorts: 4, price: 380 },
  { id: 'b650', name: 'MSI MAG B650 Tomahawk', socket: 'AM5', ramType: 'DDR5', formFactor: 'ATX', m2Slots: 3, sataPorts: 6, price: 700 },
  { id: 'x670e', name: 'ASUS ROG Strix X670E-E', socket: 'AM5', ramType: 'DDR5', formFactor: 'ATX', m2Slots: 4, sataPorts: 4, price: 1500 },
];