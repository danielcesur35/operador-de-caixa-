// FIX: Provide full implementation for the QuickFunctions component.
import React from 'react';
import { Icon } from './icons';

interface QuickFunctionsProps {
    onSearch: () => void;
    onEdit: () => void;
    onDelete: () => void;
    onDiscount: () => void;
    onSuspend: () => void;
    onManager: () => void;
    isItemSelected: boolean;
}

const QuickFunctionButton: React.FC<{ onClick: () => void; icon: React.ComponentProps<typeof Icon>['name']; label: string; disabled?: boolean; }> = ({ onClick, icon, label, disabled }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="bg-gray-700 text-gray-200 rounded-lg p-3 flex flex-col items-center justify-center hover:bg-blue-600 transition-colors disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed"
    >
        <Icon name={icon} className="w-8 h-8 mb-1" />
        <span className="text-xs font-semibold">{label}</span>
    </button>
);

const QuickFunctions = ({ onSearch, onEdit, onDelete, onDiscount, onSuspend, onManager, isItemSelected }: QuickFunctionsProps) => {
    return (
        <div className="bg-gray-800 rounded-lg p-4 h-full shadow-lg">
            <div className="grid grid-cols-3 grid-rows-2 gap-3 h-full">
                <QuickFunctionButton onClick={onSearch} icon="search" label="Pesquisar Prod." />
                <QuickFunctionButton onClick={onEdit} icon="edit" label="Editar Item" disabled={!isItemSelected} />
                <QuickFunctionButton onClick={onDelete} icon="trash" label="Remover Item" disabled={!isItemSelected} />
                <QuickFunctionButton onClick={onDiscount} icon="discount" label="Aplicar Desconto" disabled={!isItemSelected} />
                <QuickFunctionButton onClick={onSuspend} icon="pause" label="Suspender Venda" />
                <QuickFunctionButton onClick={onManager} icon="supervisor" label="Gerente" />
            </div>
        </div>
    );
};

export default QuickFunctions;
