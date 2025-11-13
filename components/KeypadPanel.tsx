import React from 'react';

interface KeypadButtonProps {
    onClick: (value: string) => void;
    value: string;
    className?: string;
    label?: string;
    children?: React.ReactNode;
}

// FIX: Explicitly type KeypadButton as React.FC to correctly handle the 'key' prop in loops.
const KeypadButton: React.FC<KeypadButtonProps> = ({ onClick, value, className = '', label, children }) => (
    <button
        onClick={() => onClick(value)}
        className={`bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg shadow-md transition-colors text-xl flex items-center justify-center ${className}`}
    >
        {children || label || value}
    </button>
);

interface KeypadPanelProps {
    onInput: (value: string) => void;
    onEnter: () => void;
    onClear: () => void;
    onPayment: () => void;
    inputValue: string;
    isCartEmpty: boolean;
}

const KeypadPanel = ({ onInput, onEnter, onClear, onPayment, inputValue, isCartEmpty }: KeypadPanelProps) => {
    return (
        <div className="bg-gray-800 rounded-lg p-4 flex flex-col h-full shadow-lg">
            <div className="bg-gray-900 text-right rounded-md p-4 mb-4 shadow-inner">
                <span className="text-4xl font-mono text-white tracking-wider">{inputValue || '0'}</span>
            </div>

            <div className="grid grid-cols-4 grid-rows-4 gap-3 flex-grow">
                {['7', '8', '9'].map(num => <KeypadButton key={num} onClick={onInput} value={num} />)}
                <KeypadButton onClick={onClear} value="C" className="bg-red-600 hover:bg-red-500 text-2xl" />
                
                {['4', '5', '6'].map(num => <KeypadButton key={num} onClick={onInput} value={num} />)}
                <KeypadButton onClick={onEnter} value="Enter" className="bg-blue-600 hover:bg-blue-500 row-span-2 text-2xl" />
                
                {['1', '2', '3'].map(num => <KeypadButton key={num} onClick={onInput} value={num} />)}

                <KeypadButton onClick={onInput} value="0" className="col-span-2" />
                <KeypadButton onClick={onInput} value="." />
            </div>

            <button
                onClick={onPayment}
                disabled={isCartEmpty}
                className="w-full mt-3 bg-green-700 hover:bg-green-600 text-white font-bold py-5 rounded-lg shadow-md transition-colors text-2xl disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed"
            >
                💸 PAGAR / FINALIZAR
            </button>
        </div>
    );
};

export default KeypadPanel;