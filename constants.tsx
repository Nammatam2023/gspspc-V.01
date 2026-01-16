
import { Product, ShowroomItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    code: 'GSP-OAK-01',
    name: 'Natural Oak SPC Flooring',
    category: 'Flooring',
    price: 450,
    description: 'พื้นไม้ SPC ลายโอ๊คธรรมชาติ หนา 4มม. กันน้ำ กันปลวก 100%',
    image: 'https://picsum.photos/seed/oak/800/600',
    features: ['กันน้ำ 100%', 'กันปลวก', 'ไม่ลามไฟ']
  },
  {
    id: '2',
    code: 'GSP-WAL-02',
    name: 'Walnut Dark SPC Flooring',
    category: 'Flooring',
    price: 490,
    description: 'ลายวอลนัทสีเข้ม หรูหรา เหมาะกับห้องรับแขกและห้องนอน',
    image: 'https://picsum.photos/seed/walnut/800/600',
    features: ['ลายไม้สมจริง', 'ติดตั้งง่ายระบบ Click-lock']
  },
  {
    id: '3',
    code: 'GSP-STAIR-01',
    name: 'SPC Stair Tread (Wood Texture)',
    category: 'Stair',
    price: 1200,
    description: 'แผ่นลูกนอนบันได SPC แข็งแรง ทนทาน ไม่ลื่น',
    image: 'https://picsum.photos/seed/stair1/800/600',
    features: ['รับแรงกระแทกสูง', 'สีเดียวกับพื้น']
  },
  {
    id: '4',
    code: 'GSP-GREY-03',
    name: 'Modern Grey SPC Flooring',
    category: 'Flooring',
    price: 450,
    description: 'โทนสีเทาโมเดิร์น เหมาะกับบ้านสไตล์ Minimal',
    image: 'https://picsum.photos/seed/grey/800/600',
    features: ['โทนสีทันสมัย', 'ทำความสะอาดง่าย']
  },
  {
    id: '5',
    code: 'GSP-STAIR-02',
    name: 'SPC Stair Nosing',
    category: 'Stair',
    price: 350,
    description: 'จมูกบันได SPC เก็บงานขอบบันไดให้สวยงามและปลอดภัย',
    image: 'https://picsum.photos/seed/stair2/800/600',
    features: ['กันลื่น', 'สวยงาม']
  }
];

export const SHOWROOM_ITEMS: ShowroomItem[] = [
  { id: 's1', title: 'Living Room Concept', image: 'https://picsum.photos/seed/room1/1200/800', type: 'Modern' },
  { id: 's2', title: 'Bedroom Warmth', image: 'https://picsum.photos/seed/room2/1200/800', type: 'Classic' },
  { id: 's3', title: 'Staircase Elegance', image: 'https://picsum.photos/seed/room3/1200/800', type: 'Stair' },
  { id: 's4', title: 'Office Space', image: 'https://picsum.photos/seed/room4/1200/800', type: 'Office' }
];

export const THEME_COLORS = {
  red: '#E11D48',
  blue: '#1E40AF',
  green: '#166534',
  gray: '#4B5563',
};
