// FIX: Provide full implementation for the SupervisorModal component.
import React, { useState, useEffect } from 'react';

const KeypadButton: React.FC<{ onClick: (val: string) => void; value: string; className?: string; children?: React.ReactNode }> = ({ onClick, value, className = '', children }) => (
    <button onClick={() => onClick(value)} className={`bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg shadow-md transition-colors text-xl p-4 ${className}`}>
        {children || value}
    </button>
);

interface SupervisorModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAuthorize: () => void;
    actionDescription: string;
}

const CORRECT_SUPERVISOR_PIN = '1001';

const SupervisorModal = ({ isOpen, onClose, onAuthorize, actionDescription }: SupervisorModalProps) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isOpen) {
            setPin('');
            setError('');
        }
    }, [isOpen]);
    
    if (!isOpen) return null;

    const handleInput = (value: string) => {
        if (pin.length < 4) {
            setPin(p => p + value);
            setError('');
        }
    };

    const handleBackspace = () => {
        setPin(p => p.slice(0, -1));
        setError('');
    };

    const handleAuthorize = () => {
        if (pin === CORRECT_SUPERVISOR_PIN) {
            onAuthorize();
        } else {
            setError('PIN de Supervisor Incorreto.');
            setPin('');
        }
    };
    
    const handleClose = () => {
        onClose();
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-sm flex flex-col p-6">
                <h2 className="text-xl font-bold text-gray-200 mb-2 text-center">Autorização de Supervisor</h2>
                <p className="text-gray-400 mb-4 text-center">É necessária autorização para: <br/><strong className="text-white">{actionDescription}</strong></p>
                
                <div className="flex justify-center items-center space-x-2 mb-4">
                    {[0, 1, 2, 3].map(i => (
                        <div key={i} className={`w-4 h-4 rounded-full ${pin.length > i ? 'bg-yellow-400' : 'bg-gray-600'}`}></div>
                    ))}
                </div>

                {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

                <div className="grid grid-cols-3 gap-3">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(val => <KeypadButton key={val} onClick={handleInput} value={val} />)}
                    <KeypadButton onClick={() => setPin('')} value="C" className="bg-red-600 hover:bg-red-500">C</KeypadButton>
                    <KeypadButton onClick={handleInput} value="0" />
                    <KeypadButton onClick={handleBackspace} value="del">⌫</KeypadButton>
                </div>
                
                <button onClick={handleAuthorize} disabled={pin.length !== 4} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg mt-4 text-lg disabled:bg-gray-500 disabled:cursor-not-allowed">Autorizar</button>
                <button onClick={handleClose} className="mt-2 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-lg w-full">Cancelar</button>
            </div>
        </div>
    );
};

export default SupervisorModal;