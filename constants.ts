// FIX: Define constants used across the application.
import { Product } from './types';

export const IVA_RATE = 0.14;

export const PRODUCTS: Product[] = [
    // Padaria & Pastelaria
    { id: '101', name: 'Pão de Forma', price: 550, category: 'Padaria & Pastelaria' },
    { id: '102', name: 'Pão Caseiro (Kg)', price: 400, category: 'Padaria & Pastelaria', byWeight: true },
    { id: '103', name: 'Croissant Simples', price: 250, category: 'Padaria & Pastelaria' },
    { id: '104', name: 'Bolo de Chocolate (Fatia)', price: 700, category: 'Padaria & Pastelaria' },

    // Frutas & Legumes
    { id: '201', name: 'Banana (Kg)', price: 600, category: 'Frutas & Legumes', byWeight: true },
    { id: '202', name: 'Maçã Fuji (Kg)', price: 1200, category: 'Frutas & Legumes', byWeight: true },
    { id: '203', name: 'Tomate (Kg)', price: 800, category: 'Frutas & Legumes', byWeight: true },
    { id: '204', name: 'Alface', price: 300, category: 'Frutas & Legumes' },

    // Lacticínios & Ovos
    { id: '301', name: 'Leite UCAL 1L', price: 900, category: 'Lacticínios & Ovos' },
    { id: '302', name: 'Queijo Fatiado (200g)', price: 1500, category: 'Lacticínios & Ovos' },
    { id: '303', name: 'Iogurte Grego', price: 450, category: 'Lacticínios & Ovos' },
    { id: '304', name: 'Ovos (Dúzia)', price: 1800, category: 'Lacticínios & Ovos' },

    // Talho & Peixaria
    { id: '401', name: 'Peito de Frango (Kg)', price: 2500, category: 'Talho & Peixaria', byWeight: true },
    { id: '402', name: 'Bife de Novilho (Kg)', price: 4500, category: 'Talho & Peixaria', byWeight: true },
    { id: '403', name: 'Posta de Corvina (Kg)', price: 3500, category: 'Talho & Peixaria', byWeight: true },
    
    // Bebidas
    { id: '501', name: 'Água Mineral 1.5L', price: 200, category: 'Bebidas' },
    { id: '502', name: 'Coca-Cola Lata 33cl', price: 250, category: 'Bebidas' },
    { id: '503', name: 'Sumo de Laranja Compal 1L', price: 1100, category: 'Bebidas' },
    { id: '504', name: 'Cerveja Cuca Lata', price: 300, category: 'Bebidas' },
    
    // Mercearia
    { id: '601', name: 'Arroz Agulha 1Kg', price: 950, category: 'Mercearia' },
    { id: '602', name: 'Azeite Gallo 750ml', price: 4000, category: 'Mercearia' },
    { id: '603', name: 'Atum em Lata', price: 600, category: 'Mercearia' },
];
