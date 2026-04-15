import { BedDouble, Coffee, Waves, ChefHat, Activity } from 'lucide-react';

export const STAFF_SEEDS = [
  // Admin & Supervisor
  { email: 'admin@sourcegarden.ug', name: 'Administrator', role: 'admin', department: null },
  { email: 'supervisor@sourcegarden.ug', name: 'Supervisor', role: 'supervisor', department: null },
  // Front Office
  { email: 'mustafa@sourcegarden.ug', name: 'Mustafa', role: 'staff', department: 'fo' },
  // Main Bar (1 barperson, 2 service staff)
  { email: 'mainbar@sourcegarden.ug', name: 'Main Bar Person', role: 'barperson', department: 'bar_main', serviceCenter: 'bar_main' },
  { email: 'mainbar.s1@sourcegarden.ug', name: 'Main Bar Service 1', role: 'service_staff', department: 'bar_main', serviceCenter: 'bar_main' },
  { email: 'mainbar.s2@sourcegarden.ug', name: 'Main Bar Service 2', role: 'service_staff', department: 'bar_main', serviceCenter: 'bar_main' },
  // Riverside Bar (1 barperson, 2 service staff)
  { email: 'pauline@sourcegarden.ug', name: 'Pauline', role: 'barperson', department: 'bar_river', serviceCenter: 'bar_river' },
  { email: 'riverside.s1@sourcegarden.ug', name: 'Riverside Service 1', role: 'service_staff', department: 'bar_river', serviceCenter: 'bar_river' },
  { email: 'riverside.s2@sourcegarden.ug', name: 'Riverside Service 2', role: 'service_staff', department: 'bar_river', serviceCenter: 'bar_river' },
  // New Kitchen (1 barperson, 2 service staff)
  { email: 'kitchen@sourcegarden.ug', name: 'Kitchen Person', role: 'barperson', department: 'kitchen', serviceCenter: 'kitchen' },
  { email: 'kitchen.s1@sourcegarden.ug', name: 'Kitchen Service 1', role: 'service_staff', department: 'kitchen', serviceCenter: 'kitchen' },
  { email: 'kitchen.s2@sourcegarden.ug', name: 'Kitchen Service 2', role: 'service_staff', department: 'kitchen', serviceCenter: 'kitchen' },
  // Health Club (1 barperson)
  { email: 'healthclub@sourcegarden.ug', name: 'Health Club Person', role: 'barperson', department: 'health', serviceCenter: 'health' },
  // Swimming Pool Bar (1 barperson)
  { email: 'poolbar@sourcegarden.ug', name: 'Pool Bar Person', role: 'barperson', department: 'pool_bar', serviceCenter: 'pool_bar' },
  // External Admin Users
  { email: 'faridahkyohirwe@gmail.com', name: 'Faridah Kyohirwe', role: 'admin', department: null },
  { email: 'wachaexperience@gmail.com', name: 'Wacha Experience', role: 'admin', department: null },
  { email: 'kennethahimbisibwe46@gmail.com', name: 'Kenneth Ahimbisibwe', role: 'admin', department: null },
  { email: 'ocenphillip03@gmail.com', name: 'Ocen Phillip', role: 'admin', department: null },
];

export const SERVICE_CENTERS = [
  { id: 'bar_main', name: 'Main Bar', stockTypes: ['drinks'] },
  { id: 'bar_river', name: 'Riverside Bar', stockTypes: ['drinks'] },
  { id: 'kitchen', name: 'Restaurant & Kitchen', stockTypes: ['food', 'drinks'] },
  { id: 'health', name: 'Health Club', stockTypes: ['drinks', 'services'] },
  { id: 'pool_bar', name: 'Swimming Pool Bar', stockTypes: ['drinks'] },
  { id: 'spa', name: 'Spa & Ancillary', stockTypes: ['services'] },
  { id: 'room_service', name: 'Room Service', stockTypes: ['food', 'drinks'] },
];

export const KITCHEN_STOCK_ITEMS = [
  // Proteins
  { id: 'raw_whole_fish', name: 'Whole Fish (Raw)', unit: 'pcs', category: 'Proteins' },
  { id: 'raw_fish_fillet', name: 'Fish Fillet', unit: 'kg', category: 'Proteins' },
  { id: 'raw_chicken_whole', name: 'Whole Chicken', unit: 'pcs', category: 'Proteins' },
  { id: 'raw_beef', name: 'Beef (Meat)', unit: 'kg', category: 'Proteins' },
  { id: 'raw_goat', name: 'Goat Meat', unit: 'kg', category: 'Proteins' },
  { id: 'raw_liver', name: 'Liver', unit: 'kg', category: 'Proteins' },
  { id: 'raw_eggs', name: 'Eggs', unit: 'tray', category: 'Proteins' },
  { id: 'raw_sausages', name: 'Sausages', unit: 'pkt', category: 'Proteins' },

  // Produce
  { id: 'raw_potatoes', name: 'Irish Potatoes', unit: 'sack', category: 'Produce' },
  { id: 'raw_matooke', name: 'Matooke', unit: 'bunch', category: 'Produce' },
  { id: 'raw_rice', name: 'Rice', unit: 'kg', category: 'Produce' },
  { id: 'raw_posho', name: 'Posho/Maize Flour', unit: 'kg', category: 'Produce' },
  { id: 'raw_tomatoes', name: 'Tomatoes', unit: 'box', category: 'Produce' },
  { id: 'raw_onions', name: 'Onions', unit: 'net', category: 'Produce' },
  { id: 'raw_garlic', name: 'Garlic', unit: 'kg', category: 'Produce' },
  { id: 'raw_ginger', name: 'Ginger', unit: 'kg', category: 'Produce' },
  { id: 'raw_cabbage', name: 'Cabbages', unit: 'pc', category: 'Produce' },
  { id: 'raw_green_pepper', name: 'Green Peppers', unit: 'kg', category: 'Produce' },
  { id: 'raw_carrots', name: 'Carrots', unit: 'kg', category: 'Produce' },
  { id: 'raw_fruits', name: 'Mixed Fruits', unit: 'kg', category: 'Produce' },

  // Pantry
  { id: 'raw_oil', name: 'Cooking Oil', unit: 'liters', category: 'Pantry' },
  { id: 'raw_salt', name: 'Salt', unit: 'kg', category: 'Pantry' },
  { id: 'raw_sugar', name: 'Sugar', unit: 'kg', category: 'Pantry' },
  { id: 'raw_spaghetti', name: 'Spaghetti', unit: 'pkt', category: 'Pantry' },
  { id: 'raw_wheat_flour', name: 'Wheat Flour', unit: 'kg', category: 'Pantry' },
  { id: 'raw_milk', name: 'Milk', unit: 'liters', category: 'Pantry' },
  { id: 'raw_spices', name: 'Spices (Assorted)', unit: 'tin', category: 'Pantry' },
  { id: 'raw_bread', name: 'Bread', unit: 'loaf', category: 'Pantry' },
];

export const INITIAL_ROOMS = [
  // Cottages (11)
  { id: 'cot_fam', number: 'Family', type: 'Family Cottage', price: 450000, status: 'clean' },
  { id: 'cot_ele1', number: 'Elephant 1', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_ele2', number: 'Elephant 2', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_gir1', number: 'Giraffe 1', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_gir2', number: 'Giraffe 2', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_hor1', number: 'Horse 1', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_hor2', number: 'Horse 2', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_leo1', number: 'Leopard 1', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_leo2', number: 'Leopard 2', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_zeb1', number: 'Zebra 1', type: 'Cottage', price: 170000, status: 'clean' },
  { id: 'cot_zeb2', number: 'Zebra 2', type: 'Cottage', price: 170000, status: 'clean' },
  // Old Wing (2)
  { id: 'old_04', number: 'D/RM4', type: 'Deluxe Double', price: 120000, status: 'clean' },
  { id: 'old_05', number: 'D/RM5', type: 'Deluxe Double', price: 120000, status: 'clean' },
  // Twins (8)
  { id: 'twin_1', number: 'TWIN 1', type: 'Twin', price: 150000, status: 'clean' },
  { id: 'twin_2', number: 'TWIN 2', type: 'Twin', price: 150000, status: 'clean' },
  { id: 'twin_3', number: 'TWIN 3', type: 'Twin', price: 150000, status: 'clean' },
  { id: 'twin_4', number: 'TWIN 4', type: 'Twin', price: 150000, status: 'clean' },
  { id: 'twin_5', number: 'TWIN 5', type: 'Twin', price: 150000, status: 'clean' },
  { id: 'twin_6', number: 'TWIN 6', type: 'Twin', price: 150000, status: 'clean' },
  { id: 'twin_7', number: 'TWIN 7', type: 'Twin', price: 150000, status: 'clean' },
  { id: 'twin_8', number: 'TWIN 8', type: 'Twin', price: 150000, status: 'clean' },
  // Main Rooms 1-58 (to reach 79 total)
  ...Array.from({ length: 58 }, (_, i) => ({
    id: `rm_${(i + 1).toString().padStart(2, '0')}`,
    number: `RM ${i + 1}`,
    type: (i + 1) % 10 === 0 ? 'Suite' : (i + 1) % 3 === 0 ? 'Deluxe Double' : 'Deluxe Single',
    price: (i + 1) % 10 === 0 ? 250000 : (i + 1) % 3 === 0 ? 140000 : 120000,
    status: 'clean'
  })),
];

export const DEPARTMENTS = [
  { id: 'fo', name: 'Front Office', icon: BedDouble, color: 'bg-blue-600', isServiceCenter: false },
  { id: 'bar_main', name: 'Main Bar', icon: Coffee, color: 'bg-amber-600', isServiceCenter: true },
  { id: 'bar_river', name: 'Riverside Bar', icon: Waves, color: 'bg-cyan-600', isServiceCenter: true },
  { id: 'kitchen', name: 'New Kitchen', icon: ChefHat, color: 'bg-red-600', isServiceCenter: true },
  { id: 'health', name: 'Health Club', icon: Activity, color: 'bg-emerald-600', isServiceCenter: true },
  { id: 'pool_bar', name: 'Swimming Pool Bar', icon: Waves, color: 'bg-indigo-600', isServiceCenter: true },
  { id: 'spa', name: 'Spa & Ancillary', icon: Activity, color: 'bg-fuchsia-600', isServiceCenter: true },
  { id: 'room_service', name: 'Room Service', icon: ChefHat, color: 'bg-orange-600', isServiceCenter: true },
];
