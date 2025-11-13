import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import { Icon } from './icons';

interface ProductSearchModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectProduct: (product: Product) => void;
    initialCategory?: string;
}

const ProductSearchModal = ({ isOpen, onClose, onSelectProduct, initialCategory }: ProductSearchModalProps) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'Todos');

    React.useEffect(() => {
        if (isOpen) {
            setSelectedCategory(initialCategory || 'Todos');
        }
    }, [isOpen, initialCategory]);

    const categories = ['Todos', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

    const filteredProducts = useMemo(() => {
        return PRODUCTS.filter(product => {
            const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.id.includes(searchTerm);
            return matchesCategory && matchesSearch;
        });
    }, [searchTerm, selectedCategory]);

    if (!isOpen) return null;

    const handleSelect = (product: Product) => {
        onSelectProduct(product);
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl h-[80vh] flex flex-col">
                <header className="p-4 border-b border-gray-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-200">Pesquisar Produto</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
                </header>
                
                <div className="p-4 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow">
                        <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Pesquisar por nome ou PLU..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded-md py-2 pl-10 pr-4 text-white focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                     <select 
                        value={selectedCategory} 
                        onChange={e => setSelectedCategory(e.target.value)}
                        className="bg-gray-900 border border-gray-700 rounded-md py-2 px-4 text-white focus:ring-blue-500 focus:border-blue-500"
                     >
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>
                
                <div className="flex-grow overflow-y-auto px-4 pb-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredProducts.map(product => (
                            <button
                                key={product.id}
                                onClick={() => handleSelect(product)}
                                className="bg-gray-700 p-4 rounded-lg text-left hover:bg-blue-600 transition-colors shadow-md flex flex-col justify-between"
                            >
                                <div className="font-bold text-white">{product.name}</div>
                                <div className="text-sm text-gray-400">{product.category}</div>
                                <div className="mt-2 text-lg font-mono text-green-400">{product.price.toFixed(2)} AOA</div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductSearchModal;