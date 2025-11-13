import React, { useRef, useState } from 'react';
import { CartItem } from '../types';

// Declare the libraries loaded from CDN to TypeScript
declare const html2canvas: any;
declare const jspdf: any;

interface PrintPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    cartItems: CartItem[];
    subtotal: number;
    iva: number;
    total: number;
    nif: string;
    customerName: string;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', minimumFractionDigits: 2 })
        .format(amount).replace(/\s?AOA/g, '');
};

const PrintPreviewModal = (props: PrintPreviewModalProps) => {
    const { isOpen, onClose, cartItems, subtotal, iva, total, nif, customerName } = props;
    const receiptRef = useRef<HTMLDivElement>(null);
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

    if (!isOpen) return null;

    const handleGeneratePdf = () => {
        if (!receiptRef.current) return;
        setIsGeneratingPdf(true);

        html2canvas(receiptRef.current, { scale: 2 }) // Increase scale for better quality
            .then((canvas: HTMLCanvasElement) => {
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = jspdf;
                // Create a PDF with the exact dimensions of the captured content
                const pdf = new jsPDF({
                    orientation: 'portrait',
                    unit: 'px',
                    format: [canvas.width, canvas.height]
                });
                
                // Set a title for the PDF, which browsers often use as the default filename
                pdf.setProperties({
                    title: `Recibo-TuzoPOS-${Date.now()}`
                });

                pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
                pdf.output('dataurlnewwindow'); // Open PDF in a new browser tab
            })
            .catch((err: any) => {
                console.error("Error generating PDF:", err);
                alert("Ocorreu um erro ao gerar o PDF.");
            })
            .finally(() => {
                setIsGeneratingPdf(false);
            });
    };

    const now = new Date();

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-sm flex flex-col">
                <header className="p-4 border-b border-gray-700">
                    <h2 className="text-xl font-bold text-center">Pré-visualização do Talão</h2>
                </header>
                
                <div className="p-2 flex-grow overflow-y-auto max-h-[60vh]">
                    <div ref={receiptRef} className="p-4 bg-white text-black font-mono text-xs">
                        <div className="text-center">
                            <h3 className="font-bold text-sm">SUPERMERCADO TUZOLEX</h3>
                            <p>Luanda, Angola</p>
                            <p>www.tuzolex.co.ao</p>
                            <p className="font-bold my-2 text-red-600">*** SEM VALOR FISCAL ***</p>
                        </div>
                        
                        <div className="border-t border-b border-dashed border-gray-400 my-2 py-1">
                            <p>Data: {now.toLocaleDateString('pt-AO')}</p>
                            <p>Hora: {now.toLocaleTimeString('pt-AO')}</p>
                            <p>Cliente: {customerName || 'Consumidor Final'}</p>
                            {nif && <p>NIF: {nif}</p>}
                        </div>

                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th className="text-left">Produto</th>
                                    <th className="text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((item, index) => (
                                    <tr key={`${item.id}-${index}`}>
                                        <td className="text-left align-top">
                                            {item.name}
                                            <div className="text-gray-600">{item.quantity} x {formatCurrency(item.price)}</div>
                                        </td>
                                        <td className="text-right align-top">{formatCurrency(item.price * item.quantity)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="border-t border-dashed border-gray-400 mt-2 pt-2">
                            <div className="flex justify-between"><p>Subtotal:</p><p>{formatCurrency(subtotal)}</p></div>
                            <div className="flex justify-between"><p>IVA (14%):</p><p>{formatCurrency(iva)}</p></div>
                            <div className="flex justify-between font-bold text-lg mt-1"><p>TOTAL:</p><p>{formatCurrency(total)}</p></div>
                        </div>
                        
                        <div className="text-center mt-4">
                            <p>Obrigado pela sua preferência!</p>
                        </div>
                    </div>
                </div>

                <footer className="p-4 border-t border-gray-700 flex flex-col gap-2">
                    <button 
                        onClick={handleGeneratePdf} 
                        disabled={isGeneratingPdf}
                        className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-500 disabled:cursor-wait"
                    >
                        {isGeneratingPdf ? 'A gerar PDF...' : 'Gerar PDF / Abrir em Nova Janela'}
                    </button>
                    <button onClick={onClose} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg">Fechar Pré-visualização</button>
                </footer>
            </div>
        </div>
    );
};

export default PrintPreviewModal;