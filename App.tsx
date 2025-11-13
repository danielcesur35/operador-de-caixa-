import React, { useState, useCallback } from 'react';
import { CartItem, Product } from './types';
import { PRODUCTS, IVA_RATE } from './constants';
import VirtualReceipt from './components/VirtualReceipt';
import QuickFunctions from './components/QuickFunctions';
import KeypadPanel from './components/KeypadPanel';
import ProductSearchModal from './components/ProductSearchModal';
import QuantityModal from './components/QuantityModal';
import PaymentModal from './components/PaymentModal';
import ReviewModal from './components/ReviewModal';

const App = () => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
    const [inputValue, setInputValue] = useState('');

    // Modal States
    const [isSearchModalOpen, setSearchModalOpen] = useState(false);
    const [isQuantityModalOpen, setQuantityModalOpen] = useState(false);
    const [itemForQuantity, setItemForQuantity] = useState<Product | CartItem | null>(null);
    const [isReviewModalOpen, setReviewModalOpen] = useState(false);
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);

    // Customer Info
    const [nif, setNif] = useState('');
    const [customerName, setCustomerName] = useState('');

    const resetSale = useCallback(() => {
        setCartItems([]);
        setSelectedItemIndex(null);
        setInputValue('');
        setNif('');
        setCustomerName('');
    }, []);

    const handleAddItem = useCallback((product: Product, quantity: number) => {
        const existingItemIndex = cartItems.findIndex(item => item.id === product.id && !item.byWeight);
        
        if (existingItemIndex !== -1 && !product.byWeight) {
            // Update quantity for existing item (if not by weight)
            const updatedCart = [...cartItems];
            updatedCart[existingItemIndex].quantity += quantity;
            setCartItems(updatedCart);
        } else {
            // Add new item
            const newItem: CartItem = { ...product, quantity };
            setCartItems(prev => [...prev, newItem]);
        }
        setQuantityModalOpen(false);
        setItemForQuantity(null);
        setInputValue('');
    }, [cartItems]);

    const handleProductLookup = useCallback((product: Product) => {
        if (product.byWeight) {
            setItemForQuantity(product);
            setQuantityModalOpen(true);
        } else {
            handleAddItem(product, 1);
        }
    }, [handleAddItem]);
    
    const handleKeypadInput = (value: string) => {
        if (value === '.') {
            // This is handled by QuantityModal now, keypad here is just for PLU
            return;
        }
        setInputValue(prev => prev + value);
    };

    const handleKeypadClear = () => {
        setInputValue('');
    };

    const handleKeypadEnter = () => {
        if (!inputValue) return;
        const product = PRODUCTS.find(p => p.id === inputValue);
        if (product) {
            handleProductLookup(product);
        } else {
            alert(`Produto com PLU "${inputValue}" não encontrado.`);
        }
        setInputValue('');
    };

    const handleSelectItem = (index: number) => {
        setSelectedItemIndex(index === selectedItemIndex ? null : index);
    };
    
    const handleSelectProductFromSearch = (product: Product) => {
        setSearchModalOpen(false);
        // Always ask for quantity, even if not by weight, for better UX
        setItemForQuantity(product);
        setQuantityModalOpen(true);
    };

    const confirmQuantity = (quantity: number) => {
        if (itemForQuantity) {
            if ('quantity' in itemForQuantity) { // Editing existing item
                const updatedCart = [...cartItems];
                if(selectedItemIndex !== null) {
                    updatedCart[selectedItemIndex].quantity = quantity;
                    setCartItems(updatedCart);
                    setSelectedItemIndex(null);
                }
            } else { // Adding new item
                handleAddItem(itemForQuantity, quantity);
            }
        }
        setQuantityModalOpen(false);
        setItemForQuantity(null);
    };

    const handleVoidItem = () => {
        if (selectedItemIndex !== null) {
            setCartItems(prev => prev.filter((_, index) => index !== selectedItemIndex));
            setSelectedItemIndex(null);
        }
    };

    const handleChangeQuantity = () => {
        if (selectedItemIndex !== null) {
            setItemForQuantity(cartItems[selectedItemIndex]);
            setQuantityModalOpen(true);
        }
    };

    const handleOpenPaymentFlow = () => {
        if (cartItems.length > 0) {
            setReviewModalOpen(true);
        }
    };

    const handleConfirmReview = () => {
        setReviewModalOpen(false);
        setPaymentModalOpen(true);
    };

    const handlePaymentSuccess = useCallback(() => {
        // Here you would normally print the receipt, save transaction, etc.
        console.log("Payment successful! Starting new sale.");
        setPaymentModalOpen(false);
        resetSale();
    }, [resetSale]);

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const iva = subtotal * IVA_RATE;
    const total = subtotal + iva;
    
    return (
        <div className="bg-gray-900 text-white h-screen w-screen flex flex-col font-sans overflow-hidden">
            <header className="bg-gray-800 shadow-md p-4">
                <h1 className="text-2xl font-bold">TuzoPOS - Ponto de Venda</h1>
            </header>
            <main className="flex-grow p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 h-[calc(100vh-68px)]">
                <div className="lg:col-span-5 h-full">
                    <VirtualReceipt 
                        cartItems={cartItems} 
                        selectedItemIndex={selectedItemIndex}
                        onSelectItem={handleSelectItem}
                    />
                </div>
                <div className="lg:col-span-3 h-full">
                     <QuickFunctions 
                        onSearch={() => setSearchModalOpen(true)}
                        onChangeQuantity={handleChangeQuantity}
                        onVoidItem={handleVoidItem}
                        isItemSelected={selectedItemIndex !== null}
                    />
                </div>
                <div className="lg:col-span-4 h-full">
                    <KeypadPanel
                        onInput={handleKeypadInput}
                        onEnter={handleKeypadEnter}
                        onClear={handleKeypadClear}
                        onPayment={handleOpenPaymentFlow}
                        inputValue={inputValue}
                        isCartEmpty={cartItems.length === 0}
                    />
                </div>
            </main>
            
            <ProductSearchModal 
                isOpen={isSearchModalOpen}
                onClose={() => setSearchModalOpen(false)}
                onSelectProduct={handleSelectProductFromSearch}
            />

            <QuantityModal 
                isOpen={isQuantityModalOpen}
                onClose={() => {
                    setQuantityModalOpen(false);
                    setItemForQuantity(null);
                }}
                onConfirm={confirmQuantity}
                item={itemForQuantity}
            />

            <ReviewModal 
                isOpen={isReviewModalOpen}
                onClose={() => setReviewModalOpen(false)}
                onConfirm={handleConfirmReview}
                cartItems={cartItems}
                subtotal={subtotal}
                iva={iva}
                total={total}
                nif={nif}
                setNif={setNif}
                customerName={customerName}
                setCustomerName={setCustomerName}
            />
            
            <PaymentModal
                isOpen={isPaymentModalOpen}
                onClose={() => setPaymentModalOpen(false)}
                onPaymentSuccess={handlePaymentSuccess}
                totalAmount={total}
            />
        </div>
    );
};

export default App;