
import { Product } from './types';

export const PRODUCTS: Product[] = [
    { id: '1001', name: 'Pão Cacetinho', price: 100, category: 'Padaria' },
    { id: '1002', name: 'Pão Garoto', price: 50, category: 'Padaria' },
    { id: '1003', name: 'Pão Caseiro', price: 350, category: 'Padaria' },
    { id: '2001', name: 'Ginguba (kg)', price: 1500, category: 'Hortífrutícolas', byWeight: true },
    { id: '2002', name: 'Banana-pão (Unid.)', price: 200, category: 'Hortífrutícolas' },
    { id: '2003', name: 'Tomate (kg)', price: 1200, category: 'Hortífrutícolas', byWeight: true },
    { id: '2004', name: 'Cebola (kg)', price: 1000, category: 'Hortífrutícolas', byWeight: true },
    { id: '2005', name: 'Mandioca (kg)', price: 800, category: 'Hortífrutícolas', byWeight: true },
    { id: '2006', name: 'Batata-doce (kg)', price: 900, category: 'Hortífrutícolas', byWeight: true },
    { id: '3001', name: 'Bife de Vaca (kg)', price: 5500, category: 'Talho/Charcutaria', byWeight: true },
    { id: '3002', name: 'Peito de Frango (kg)', price: 4200, category: 'Talho/Charcutaria', byWeight: true },
    { id: '4001', name: 'Cerveja Cuca 33cl', price: 250, category: 'Bebidas' },
    { id: '4002', name: 'Cerveja EKA 33cl', price: 250, category: 'Bebidas' },
    { id: '4003', name: 'Cerveja Nocal 33cl', price: 240, category: 'Bebidas' },
    { id: '4004', name: 'Refrigerante Blue', price: 200, category: 'Bebidas' },
    { id: '4005', name: 'Água da Chela 1.5L', price: 150, category: 'Bebidas' },
    { id: '4006', name: 'Água Pura 1.5L', price: 150, category: 'Bebidas' },
    { id: '5001', name: 'Arroz Tio Zé 25kg', price: 18500, category: 'Cesta Básica' },
    { id: '5002', name: 'Arroz Meu Bairro 5kg', price: 4000, category: 'Cesta Básica' },
    { id: '5003', name: 'Fuba de Milho TUA 1kg', price: 750, category: 'Cesta Básica' },
    { id: '5004', name: 'Fuba de Milho Pura 1kg', price: 780, category: 'Cesta Básica' },
    { id: '5005', name: 'Óleo Fula 1L', price: 1800, category: 'Cesta Básica' },
    { id: '5006', name: 'Óleo Soya 1L', price: 1750, category: 'Cesta Básica' },
    { id: '5007', name: 'Açúcar Amarelo 1kg', price: 900, category: 'Cesta Básica' },
    { id: '6001', name: 'Sabão Azul e Branco', price: 300, category: 'Outros' },
    { id: '6002', name: 'Lixívia Nevex 1L', price: 650, category: 'Outros' },
];

export const IVA_RATE = 0.14; // 14%
