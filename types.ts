// FIX: Define interfaces and enums used across the application.
export interface Product {
    id: string; // PLU code
    name: string;
    price: number;
    category: string;
    byWeight?: boolean; // For items sold by weight
}

export interface CartItem extends Product {
    quantity: number;
}

export enum PaymentMethod {
    Cash = 'Dinheiro',
    Card = 'Multibanco',
    QRCode = 'QR Code',
    Mixed = 'Misto',
    Reference = 'Referência'
}

export enum PaymentStatus {
    Idle,
    WaitingForCash,
    CalculatingChange,
    WaitingForTPA,
    ProcessingTPA,
    WaitingForQR,
    Success,
    Failed,
}
