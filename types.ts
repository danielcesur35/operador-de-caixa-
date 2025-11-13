
export interface Product {
    id: string; // PLU or Barcode
    name: string;
    price: number;
    category: 'Padaria' | 'Hortífrutícolas' | 'Talho/Charcutaria' | 'Bebidas' | 'Cesta Básica' | 'Outros';
    byWeight?: boolean; // If true, quantity can be a decimal
}

export interface CartItem extends Product {
    quantity: number;
}

export enum PaymentMethod {
    Cash = 'Numerário',
    Card = 'TPA / Multicaixa',
    QRCode = 'QR Code Express',
    Reference = 'Referência MCX',
    Mixed = 'Pagamento Misto',
}

export enum PaymentStatus {
    Idle,
    WaitingForCash,
    CalculatingChange,
    WaitingForTPA,
    ProcessingTPA,
    WaitingForQR,
    WaitingForReference,
    MixedPaymentCash,
    MixedPaymentCard,
    Success,
    Failed,
}
