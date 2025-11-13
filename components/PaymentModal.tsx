import React, { useState, useEffect, useCallback } from 'react';
import { PaymentMethod, PaymentStatus } from '../types';
import { Icon } from './icons';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onPaymentSuccess: () => void;
    totalAmount: number;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-AO', {
        style: 'currency',
        currency: 'AOA',
    }).format(amount);
};

// Sub-component for the cash payment flow
const CashPaymentView: React.FC<{ total: number; onComplete: (paid: number) => void }> = ({ total, onComplete }) => {
    const [input, setInput] = useState('');
    
    const handleInput = (val: string) => setInput(prev => prev + val);
    const handleClear = () => setInput('');
    const handleConfirm = () => {
        const amount = parseFloat(input);
        if (!isNaN(amount) && amount >= total) {
            onComplete(amount);
        } else {
            alert('Valor insuficiente ou inválido.');
        }
    }

    return (
        <div className="flex flex-col items-center">
            <p className="text-lg text-gray-300 mb-2">Valor a Pagar: <span className="font-bold text-white">{formatCurrency(total)}</span></p>
            <p className="text-lg text-gray-300 mb-4">Valor Entregue:</p>
            <div className="bg-gray-900 text-right rounded p-4 mb-4 w-full max-w-xs">
                <span className="text-4xl font-mono text-white">{formatCurrency(parseFloat(input || '0'))}</span>
            </div>
            <div className="grid grid-cols-3 gap-3 w-full max-w-xs">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', '.'].map(val => 
                    <button key={val} onClick={() => handleInput(val)} className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-xl">{val}</button>
                )}
                 <button onClick={handleClear} className="col-span-3 bg-red-600 hover:bg-red-500 rounded-lg p-4 text-xl">LIMPAR</button>
            </div>
            <button onClick={handleConfirm} className="w-full max-w-xs mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg text-xl">Confirmar Valor</button>
        </div>
    );
}

const PaymentModal = ({ isOpen, onClose, onPaymentSuccess, totalAmount }: PaymentModalProps) => {
    const [status, setStatus] = useState<PaymentStatus>(PaymentStatus.Idle);
    const [amountPaid, setAmountPaid] = useState(0);

    // Reset state when modal is opened/closed
    useEffect(() => {
        if (isOpen) {
            setStatus(PaymentStatus.Idle);
            setAmountPaid(0);
        }
    }, [isOpen]);

    const handleSelectMethod = useCallback((method: PaymentMethod) => {
        switch (method) {
            case PaymentMethod.Cash:
                setStatus(PaymentStatus.WaitingForCash);
                break;
            case PaymentMethod.Card:
                setStatus(PaymentStatus.WaitingForTPA);
                // Simulate TPA interaction
                setTimeout(() => setStatus(PaymentStatus.ProcessingTPA), 500);
                setTimeout(() => setStatus(PaymentStatus.Success), 3500);
                break;
            case PaymentMethod.QRCode:
                setStatus(PaymentStatus.WaitingForQR);
                // Simulate QR scan and confirmation
                setTimeout(() => setStatus(PaymentStatus.Success), 5000);
                break;
            default:
                alert('Método de pagamento não implementado.');
                break;
        }
    }, []);

    const handleCashPaymentComplete = (paid: number) => {
        setAmountPaid(paid);
        setStatus(PaymentStatus.CalculatingChange);
        setTimeout(() => setStatus(PaymentStatus.Success), 2000);
    };

    // When success status is set, trigger the onPaymentSuccess callback after a short delay
    useEffect(() => {
        if (status === PaymentStatus.Success) {
            const timer = setTimeout(() => {
                onPaymentSuccess();
            }, 2500);
            return () => clearTimeout(timer);
        }
    }, [status, onPaymentSuccess]);
    
    if (!isOpen) return null;

    const change = amountPaid - totalAmount;

    const renderContent = () => {
        switch (status) {
            case PaymentStatus.Idle:
                return (
                    <>
                        <h3 className="text-2xl font-bold text-center mb-2">Selecione o Método de Pagamento</h3>
                        <p className="text-4xl font-bold text-center text-green-400 mb-6">{formatCurrency(totalAmount)}</p>
                        <div className="grid grid-cols-2 grid-rows-2 gap-4">
                            {(Object.values(PaymentMethod).filter(m => m !== PaymentMethod.Mixed && m !== PaymentMethod.Reference)).map(method => (
                                <button key={method} onClick={() => handleSelectMethod(method)} className="bg-gray-700 text-gray-200 rounded-lg p-6 flex flex-col items-center justify-center hover:bg-blue-600 transition-colors">
                                    <Icon name={method === PaymentMethod.Cash ? 'cash' : method === PaymentMethod.Card ? 'card' : 'qr'} className="w-12 h-12 mb-2"/>
                                    <span className="text-lg font-semibold">{method}</span>
                                </button>
                            ))}
                        </div>
                    </>
                );
            case PaymentStatus.WaitingForCash:
                return <CashPaymentView total={totalAmount} onComplete={handleCashPaymentComplete} />;
            
            case PaymentStatus.CalculatingChange:
                return (
                    <div className="text-center">
                        <Icon name="clock" className="w-20 h-20 text-blue-400 mx-auto animate-spin mb-4" />
                        <h3 className="text-2xl font-bold">A calcular troco...</h3>
                        <p className="text-xl mt-4">Valor Entregue: <span className="font-mono">{formatCurrency(amountPaid)}</span></p>
                        <p className="text-xl">Total: <span className="font-mono">{formatCurrency(totalAmount)}</span></p>
                    </div>
                );

            case PaymentStatus.WaitingForTPA:
            case PaymentStatus.ProcessingTPA:
                return (
                     <div className="text-center">
                        <Icon name="card" className="w-20 h-20 text-blue-400 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold">Pagamento por TPA</h3>
                        <p className="text-xl mt-4 animate-pulse">{status === PaymentStatus.WaitingForTPA ? 'Por favor, insira o cartão...' : 'A processar... Não remova o cartão.'}</p>
                    </div>
                );

             case PaymentStatus.WaitingForQR:
                return (
                     <div className="text-center">
                        <Icon name="qr" className="w-20 h-20 text-gray-200 mx-auto mb-4 p-2 bg-white rounded-lg" />
                        <h3 className="text-2xl font-bold">Pagamento por QR Code</h3>
                        <p className="text-xl mt-4 animate-pulse">Aguardando confirmação do pagamento...</p>
                    </div>
                );
            
            case PaymentStatus.Success:
                 return (
                     <div className="text-center">
                        <Icon name="check-circle" className="w-24 h-24 text-green-400 mx-auto mb-4" />
                        <h3 className="text-3xl font-bold text-green-400">Pagamento Concluído!</h3>
                        {change > 0 && (
                             <p className="text-2xl mt-4">Troco: <span className="font-bold font-mono">{formatCurrency(change)}</span></p>
                        )}
                        <p className="mt-4 text-gray-400">A imprimir o talão...</p>
                    </div>
                );

            case PaymentStatus.Failed:
                 return (
                     <div className="text-center">
                        <Icon name="x-circle" className="w-24 h-24 text-red-500 mx-auto mb-4" />
                        <h3 className="text-3xl font-bold text-red-500">Pagamento Falhou</h3>
                        <p className="mt-4 text-gray-300">Por favor, tente outro método de pagamento.</p>
                        <button onClick={() => setStatus(PaymentStatus.Idle)} className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-lg">Tentar Novamente</button>
                    </div>
                 );

            default:
                return <p>Estado de pagamento desconhecido.</p>
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-lg flex flex-col p-6 min-h-[400px]">
                <div className="flex-grow flex flex-col justify-center">
                    {renderContent()}
                </div>
                {status !== PaymentStatus.Success && status !== PaymentStatus.Failed && (
                     <footer className="mt-6 text-center">
                        <button onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-lg">Cancelar Pagamento</button>
                    </footer>
                )}
            </div>
        </div>
    );
};

export default PaymentModal;
