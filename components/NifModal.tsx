import React, { useState } from 'react';

interface KeypadButtonProps {
    onClick: (value: string) => void;
    value: string;
    className?: string;
    children?: React.ReactNode;
}

// FIX: Explicitly type KeypadButton as React.FC to correctly handle the 'key' prop in loops.
const KeypadButton: React.FC<KeypadButtonProps> = ({ onClick, value, className = '', children }) => (
    <button onClick={() => onClick(value)} className={`bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg shadow-md transition-colors text-xl p-4 ${className}`}>
        {children || value}
    </button>
);

interface NifModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (nif: string) => void;
}

const NifModal = ({ isOpen, onClose, onConfirm }: NifModalProps) => {
    const [nif, setNif] = useState('');

    if (!isOpen) return null;

    const handleInput = (value: string) => {
        if (nif.length < 9) {
            setNif(prev => prev + value);
        }
    };
    
    const handleBackspace = () => {
        setNif(prev => prev.slice(0, -1));
    };

    const handleConfirm = () => {
        if (nif.length === 9) {
            onConfirm(nif);
            setNif('');
        } else {
            alert('NIF inválido. Deve conter 9 dígitos.');
        }
    };
    
    const handleSkip = () => {
        onConfirm(''); // Empty string for "Consumidor Final"
        setNif('');
        onClose();
    }
    
    const handleClose = () => {
        setNif('');
        onClose();
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-sm flex flex-col p-6">
                <h2 className="text-xl font-bold text-gray-200 mb-4 text-center">Inserir NIF do Cliente</h2>
                
                <div className="w-full bg-gray-900 border border-gray-700 rounded-md py-3 px-4 text-white text-2xl text-center font-mono tracking-[.2em] mb-4">
                    {nif || '---------'}
                </div>

                <div className="grid grid-cols-3 gap-3">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(val => <KeypadButton key={val} onClick={handleInput} value={val} />)}
                    <KeypadButton onClick={handleBackspace} value="del">⌫</KeypadButton>
                    <KeypadButton onClick={handleInput} value="0" />
                    <KeypadButton onClick={() => setNif('')} value="C" className="bg-red-600 hover:bg-red-500">C</KeypadButton>
                </div>
                
                <button onClick={handleConfirm} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg mt-4 text-lg">Confirmar NIF</button>
                <div className="flex justify-between gap-4 mt-2">
                    <button onClick={handleClose} className="flex-1 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-lg">Cancelar</button>
                    <button onClick={handleSkip} className="flex-1 bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 px-6 rounded-lg">Consumidor Final</button>
                </div>
            </div>
        </div>
    );
};

export default NifModal;