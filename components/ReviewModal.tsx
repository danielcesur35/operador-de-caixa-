import React, { useState } from 'react';
import { CartItem } from '../types';
import { Icon } from './icons';
import NifModal from './NifModal';
import ClientCardModal from './ClientCardModal';
import PrintPreviewModal from './PrintPreviewModal';

interface ReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    cartItems: CartItem[];
    subtotal: number;
    iva: number;
    total: number;
    nif: string;
    setNif: (nif: string) => void;
    customerName: string;
    setCustomerName: (name: string) => void;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(amount);
};

const ReviewModal = (props: ReviewModalProps) => {
    const { isOpen, onClose, onConfirm, cartItems, subtotal, iva, total, nif, setNif, customerName, setCustomerName } = props;
    const [isNifModalOpen, setNifModalOpen] = useState(false);
    const [isClientCardModalOpen, setClientCardModalOpen] = useState(false);
    const [isPrintPreviewModalOpen, setPrintPreviewModalOpen] = useState(false);

    if (!isOpen) return null;
    
    const handleConfirmNif = (nif: string) => {
        setNif(nif);
        if (nif === '999999999') { // Mock NIF for a known customer
            setCustomerName('Maria João (TuzoCliente)');
        } else if (nif) {
            setCustomerName(`Cliente NIF ${nif}`);
        }
        setNifModalOpen(false);
    }
    
    const handleConfirmClientCard = (customerInfo: {name: string, nif: string}) => {
        setCustomerName(customerInfo.name);
        setNif(customerInfo.nif);
        setClientCardModalOpen(false);
    }

    return (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
                <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-3xl h-[90vh] flex flex-col">
                    <header className="p-4 border-b border-gray-700">
                        <h2 className="text-2xl font-bold text-center">Revisão e Finalização</h2>
                    </header>
                    
                    <div className="p-4 flex-grow flex flex-col md:flex-row gap-4 overflow-hidden">
                        {/* Left Side - Receipt Details */}
                        <div className="md:w-3/5 flex flex-col bg-gray-900/50 p-4 rounded-lg">
                             <h3 className="text-lg font-semibold mb-2 text-gray-300">Resumo da Compra</h3>
                             <div className="flex-grow overflow-y-auto pr-2 border-b border-gray-700">
                                {cartItems.map((item, index) => (
                                    <div key={`${item.id}-${index}`} className="flex justify-between items-center text-sm py-1">
                                        <span className="flex-1 truncate pr-2">{item.name} ({item.quantity}x)</span>
                                        <span className="font-mono">{formatCurrency(item.price * item.quantity)}</span>
                                    </div>
                                ))}
                             </div>
                             <div className="font-mono mt-4 text-sm">
                                <div className="flex justify-between py-1"><span className="text-gray-400">Subtotal:</span><span>{formatCurrency(subtotal)}</span></div>
                                <div className="flex justify-between py-1"><span className="text-gray-400">IVA (14%):</span><span>{formatCurrency(iva)}</span></div>
                                <div className="flex justify-between py-2 text-2xl font-bold text-green-400 border-t-2 border-dashed border-gray-600 mt-2"><span>TOTAL:</span><span>{formatCurrency(total)}</span></div>
                             </div>
                        </div>

                        {/* Right Side - Actions */}
                        <div className="md:w-2/5 flex flex-col gap-4">
                            <div className="bg-gray-900/50 p-4 rounded-lg flex-grow flex flex-col justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3 text-gray-300">Cliente</h3>
                                    <div className="bg-gray-800 p-3 rounded-md text-center">
                                        <p className="font-bold text-lg">{customerName || 'Consumidor Final'}</p>
                                        {nif && <p className="text-sm text-gray-400">NIF: {nif}</p>}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-3 mt-4">
                                     <button onClick={() => setNifModalOpen(true)} className="w-full bg-gray-700 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors">Inserir NIF</button>
                                     <button onClick={() => setClientCardModalOpen(true)} className="w-full bg-gray-700 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors">Cartão Cliente (TUZOCLIENTE)</button>
                                     <button onClick={() => setPrintPreviewModalOpen(true)} className="w-full bg-gray-700 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors">Pré-visualizar Talão</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <footer className="p-4 border-t border-gray-700 flex justify-between items-center">
                         <button onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-8 rounded-lg">⬅️ VOLTAR</button>
                         <button onClick={onConfirm} className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-lg text-lg">✅ PROCEDER AO PAGAMENTO</button>
                    </footer>
                </div>
            </div>
            
            <NifModal isOpen={isNifModalOpen} onClose={() => setNifModalOpen(false)} onConfirm={handleConfirmNif} />
            <ClientCardModal isOpen={isClientCardModalOpen} onClose={() => setClientCardModalOpen(false)} onConfirm={handleConfirmClientCard} />
            <PrintPreviewModal isOpen={isPrintPreviewModalOpen} onClose={() => setPrintPreviewModalOpen(false)} cartItems={cartItems} subtotal={subtotal} iva={iva} total={total} nif={nif} customerName={customerName}/>
        </>
    );
};

export default ReviewModal;
