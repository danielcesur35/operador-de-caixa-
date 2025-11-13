import React from 'react';
import { CartItem } from '../types';
import { IVA_RATE } from '../constants';

interface VirtualReceiptProps {
    cartItems: CartItem[];
    selectedItemIndex: number | null;
    onSelectItem: (index: number) => void;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-AO', {
        style: 'currency',
        currency: 'AOA',
        minimumFractionDigits: 2,
    }).format(amount).replace('AOA', '').trim();
};

const VirtualReceipt = ({ cartItems, selectedItemIndex, onSelectItem }: VirtualReceiptProps) => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const iva = subtotal * IVA_RATE;
    const total = subtotal + iva;

    return (
        <div className="bg-gray-800 rounded-lg p-4 flex flex-col h-full shadow-lg">
            <h2 className="text-xl font-bold text-gray-300 border-b border-gray-700 pb-2 mb-4">Registo de Compras</h2>
            
            <div className="flex-grow overflow-y-auto pr-2">
                {cartItems.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-gray-500">
                        <p>Nenhum produto adicionado</p>
                    </div>
                ) : (
                    <table className="w-full text-left text-sm">
                        <thead className="text-gray-400">
                            <tr>
                                <th className="font-semibold pb-2 w-1/2">Produto</th>
                                <th className="font-semibold pb-2 text-center">Qtd.</th>
                                <th className="font-semibold pb-2 text-right">Preço Unit.</th>
                                <th className="font-semibold pb-2 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item, index) => (
                                <tr 
                                    key={`${item.id}-${index}`} 
                                    className={`border-b border-gray-700 hover:bg-gray-700/50 cursor-pointer ${selectedItemIndex === index ? 'bg-blue-900/50 ring-2 ring-blue-500 rounded' : ''}`}
                                    onClick={() => onSelectItem(index)}
                                >
                                    <td className="py-3 pr-2">{item.name}</td>
                                    <td className="py-3 text-center">{item.quantity}</td>
                                    <td className="py-3 text-right font-mono">{formatCurrency(item.price)}</td>
                                    <td className="py-3 text-right font-mono font-bold">{formatCurrency(item.price * item.quantity)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <div className="mt-auto pt-4 border-t-2 border-dashed border-gray-600 font-mono">
                <div className="flex justify-between text-md text-gray-300">
                    <span>Subtotal:</span>
                    <span>{formatCurrency(subtotal)} AOA</span>
                </div>
                <div className="flex justify-between text-md text-gray-300">
                    <span>Descontos:</span>
                    <span>{formatCurrency(0)} AOA</span>
                </div>
                <div className="flex justify-between text-md text-gray-300">
                    <span>IVA (14%):</span>
                    <span>{formatCurrency(iva)} AOA</span>
                </div>
                <div className="flex justify-between text-3xl font-bold mt-4 text-green-400 border-t border-gray-700 pt-3">
                    <span>TOTAL A PAGAR:</span>
                    <span>{formatCurrency(total)}</span>
                </div>
            </div>
        </div>
    );
};

export default VirtualReceipt;