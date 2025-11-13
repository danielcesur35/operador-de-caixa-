import React from 'react';
import { Icon } from './icons';

interface ActionButtonProps {
    icon: 'search' | 'edit' | 'trash' | 'discount' | 'pause' | 'supervisor';
    label: string;
    onClick: () => void;
    disabled?: boolean;
}

const ActionButton = ({ icon, label, onClick, disabled = false }: ActionButtonProps) => (
    <button 
        onClick={onClick}
        disabled={disabled}
        className={`
            bg-gray-700 text-gray-200 rounded-lg p-4 flex flex-col items-center justify-center 
            w-full aspect-square shadow-md transition-all duration-150
            hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900
            disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed
        `}
    >
        <Icon name={icon} className="w-10 h-10 mb-2" />
        <span className="text-sm font-semibold text-center">{label}</span>
    </button>
);

interface QuickFunctionsProps {
    onSearch: () => void;
    onChangeQuantity: () => void;
    onVoidItem: () => void;
    isItemSelected: boolean;
}

const QuickFunctions = ({ onSearch, onChangeQuantity, onVoidItem, isItemSelected }: QuickFunctionsProps) => {
    return (
        <div className="p-4 grid grid-cols-2 grid-rows-3 gap-4 h-full">
            <ActionButton icon="search" label="Pesquisar Produto (PLU)" onClick={onSearch} />
            <ActionButton icon="edit" label="Alterar Quantidade" onClick={onChangeQuantity} disabled={!isItemSelected} />
            <ActionButton icon="trash" label="Anular Item" onClick={onVoidItem} disabled={!isItemSelected} />
            <ActionButton icon="discount" label="Aplicar Desconto" onClick={() => alert("Função de supervisor necessária")} />
            <ActionButton icon="pause" label="Suspender Venda" onClick={() => alert("Venda suspensa (funcionalidade em desenvolvimento)")} />
            <ActionButton icon="supervisor" label="Chamar Supervisor" onClick={() => alert("Supervisor chamado!")} />
        </div>
    );
};

export default QuickFunctions;