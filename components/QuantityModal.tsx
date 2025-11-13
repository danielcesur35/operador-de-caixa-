import React, { useState, useEffect } from 'react';
import { CartItem, Product } from '../types';

interface KeypadButtonProps {
    onClick: (value: string) => void;
    value: string;
    className?: string;
    children?: React.ReactNode;
}

// NOTE: This is a local KeypadButton, styled for this modal.
// Defining it outside the main component to prevent re-declaration on renders (a fix for React Error #310).
// FIX: Explicitly type KeypadButton as React.FC to correctly handle the 'key' prop in loops.
const KeypadButton: React.FC<KeypadButtonProps> = ({ onClick, value, className = '', children }) => (
    <button
        onClick={() => onClick(value)}
        className={`bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg shadow-md transition-colors text-xl flex items-center justify-center p-4 ${className}`}
    >
        {children || value}
    </button>
);

interface QuantityModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (newQuantity: number) => void;
    item: CartItem | Product | null;
}

const QuantityModal = ({ isOpen, onClose, onConfirm, item }: QuantityModalProps) => {
    const [quantityStr, setQuantityStr] = useState('1');

    useEffect(() => {
        if (isOpen && item) {
             if ('quantity' in item) {
                setQuantityStr(item.quantity.toString());
            } else {
                setQuantityStr(item.byWeight ? '' : '1');
            }
        }
    }, [isOpen, item]);

    if (!isOpen || !item) return null;

    const handleInput = (value: string) => {
        if (value === '.') {
            if (item.byWeight && !quantityStr.includes('.')) {
                setQuantityStr(q => q + '.');
            }
            return;
        }
        setQuantityStr(q => q === '0' || q === '' ? value : q + value);
    };

    const handleBackspace = () => {
        setQuantityStr(q => q.slice(0, -1) || '');
    };
    
    const handleClear = () => {
        setQuantityStr('');
    }

    const handleConfirm = () => {
        const newQuantity = item.byWeight ? parseFloat(quantityStr) : parseInt(quantityStr, 10);
        if (!isNaN(newQuantity) && newQuantity > 0) {
            onConfirm(newQuantity);
        } else {
            alert('Por favor, insira uma quantidade válida.');
        }
    };

    const isInitialAdd = !('quantity' in item);
    const title = isInitialAdd ? "Inserir Quantidade" : "Alterar Quantidade";


    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-sm flex flex-col p-6">
                <h2 className="text-xl font-bold text-gray-200 mb-2">{title}</h2>
                <p className="text-gray-400 mb-4 text-ellipsis overflow-hidden whitespace-nowrap" title={item.name}>
                    Produto: <span className="font-semibold text-white">{item.name}</span>
                </p>
                
                <div className="w-full bg-gray-900 border border-gray-700 rounded-md py-3 px-4 text-white text-3xl text-right font-mono mb-4">
                    {quantityStr || '0'}
                    <span className="text-gray-500 ml-1">{item.byWeight ? 'kg' : ''}</span>
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                    {['1', '2', '3'].map(val => <KeypadButton key={val} onClick={handleInput} value={val} />)}
                    <KeypadButton onClick={handleBackspace} value="del" className="bg-yellow-600 hover:bg-yellow-500">⌫</KeypadButton>
                    
                    {['4', '5', '6'].map(val => <KeypadButton key={val} onClick={handleInput} value={val} />)}
                    <KeypadButton onClick={handleClear} value="C" className="bg-red-600 hover:bg-red-500">C</KeypadButton>
                    
                    {['7', '8', '9'].map(val => <KeypadButton key={val} onClick={handleInput} value={val} />)}
                    <button onClick={handleConfirm} className="row-span-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-md transition-colors text-2xl flex items-center justify-center">OK</button>
                    
                    <KeypadButton onClick={handleInput} value="0" className="col-span-2" />
                    {item.byWeight && <KeypadButton onClick={handleInput} value="." >.</KeypadButton>}
                </div>

                 <button onClick={onClose} className="mt-4 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-lg w-full">Cancelar</button>
            </div>
        </div>
    );
};

export default QuantityModal;