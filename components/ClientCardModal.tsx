import React, { useState, useEffect } from 'react';
import { Icon } from './icons';

interface ClientCardModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (customerInfo: {name: string, nif: string}) => void;
}

const ClientCardModal = ({ isOpen, onClose, onConfirm }: ClientCardModalProps) => {
    const [isScanning, setIsScanning] = useState(false);

    useEffect(() => {
        let timer: number;
        if (isOpen && !isScanning) {
            // Auto-start scanning simulation when modal opens
            setIsScanning(true);
            timer = window.setTimeout(() => {
                // Mock data for a successful scan
                const mockCustomer = {
                    name: 'Maria João (TuzoCliente)',
                    nif: '999999999'
                };
                onConfirm(mockCustomer);
                setIsScanning(false);
            }, 2500);
        }
        return () => clearTimeout(timer);
    }, [isOpen, isScanning, onConfirm]);
    
    const handleClose = () => {
        setIsScanning(false);
        onClose();
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-sm flex flex-col p-8 items-center text-center">
                <h2 className="text-2xl font-bold text-gray-200 mb-4">Cartão TUZOCLIENTE</h2>
                
                {isScanning ? (
                    <>
                        <p className="text-gray-400 my-4">Passe o cartão de cliente no leitor...</p>
                        <div className="relative w-40 h-24 my-4">
                             <Icon name="card" className="w-40 h-24 text-blue-400" />
                             <div className="absolute top-0 left-0 w-full h-1 bg-cyan-300 animate-[scan_2s_ease-in-out_infinite]"></div>
                        </div>
                        <style>{`
                            @keyframes scan {
                                0% { transform: translateY(0); }
                                50% { transform: translateY(88px); }
                                100% { transform: translateY(0); }
                            }
                        `}</style>
                        <p className="text-lg font-semibold animate-pulse">A LER...</p>
                    </>
                ) : (
                    <p>A iniciar leitor...</p>
                )}
                
                <button onClick={handleClose} className="mt-8 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-10 rounded-lg">Cancelar</button>
            </div>
        </div>
    );
};

export default ClientCardModal;
