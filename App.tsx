// FIX: Provide full implementation for the main App component.
import React, { useState, useCallback } from 'react';
import LoginScreen from './components/LoginScreen';
import VirtualReceipt from './components/VirtualReceipt';
import KeypadPanel from './components/KeypadPanel';
import QuickFunctions from './components/QuickFunctions';
import ProductSearchModal from './components/ProductSearchModal';
import QuantityModal from './components/QuantityModal';
import PaymentModal from './components/PaymentModal';
import ReviewModal from './components/ReviewModal';
import SupervisorModal from './components/SupervisorModal';
import { CartItem, Product } from './types';
import { PRODUCTS, IVA_RATE } from './constants';

const App = () => {
    // App State
    const [currentUser, setCurrentUser] = useState<string | null>(null);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
    const [inputValue, setInputValue] = useState('');

    // Modal States
    const [isSearchModalOpen, setSearchModalOpen] = useState(false);
    const [isQuantityModalOpen, setQuantityModalOpen] = useState(false);
    const [isReviewModalOpen, setReviewModalOpen] = useState(false);
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
    const [isSupervisorModalOpen, setSupervisorModalOpen] = useState(false);
    
    // State for modals
    const [itemForQuantity, setItemForQuantity] = useState<Product | CartItem | null>(null);
    const [supervisorAction, setSupervisorAction] = useState<{ description: string, onAuthorize: () => void } | null>(null);

    // Customer info for receipt
    const [nif, setNif] = useState('');
    const [customerName, setCustomerName] = useState('');

    // Derived State
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const iva = subtotal * IVA_RATE;
    const total = subtotal + iva;

    // Handlers
    const handleLoginSuccess = (user: string) => {
        setCurrentUser(user);
    };

    const handleLogout = () => {
        setSupervisorAction({
            description: "Terminar Sessão",
            onAuthorize: () => {
                resetSale();
                setCurrentUser(null);
            }
        });
        setSupervisorModalOpen(true);
    };

    const resetSale = useCallback(() => {
        setCartItems([]);
        setSelectedItemIndex(null);
        setInputValue('');
        setNif('');
        setCustomerName('');
    }, []);

    const handleKeypadInput = (value: string) => {
        if (value === '.') {
            if (!inputValue.includes('.')) {
                setInputValue(prev => prev + value);
            }
            return;
        }
        setInputValue(prev => prev + value);
    };

    const handleKeypadClear = () => {
        setInputValue('');
    };

    const addProductToCart = (product: Product, quantity: number) => {
        const newItem: CartItem = { ...product, quantity };
        setCartItems(prev => {
            const newCart = [...prev, newItem];
            setSelectedItemIndex(newCart.length - 1);
            return newCart;
        });
    };
    
    const updateProductInCart = (index: number, newQuantity: number) => {
        setCartItems(prev => {
            const newCart = [...prev];
            newCart[index].quantity = newQuantity;
            return newCart;
        })
    }

    const handleKeypadEnter = () => {
        if (!inputValue) return;

        const product = PRODUCTS.find(p => p.id === inputValue);
        if (product) {
            setItemForQuantity(product);
            setQuantityModalOpen(true);
        } else {
            console.warn(`Product with PLU ${inputValue} not found.`);
        }
        setInputValue('');
    };

    const handleSelectProductFromSearch = (product: Product) => {
        setSearchModalOpen(false);
        setItemForQuantity(product);
        setQuantityModalOpen(true);
    };

    const handleQuantityConfirm = (quantity: number) => {
        if (itemForQuantity) {
            if ('quantity' in itemForQuantity && selectedItemIndex !== null) {
                updateProductInCart(selectedItemIndex, quantity)
            } else { 
                addProductToCart(itemForQuantity as Product, quantity);
            }
        }
        setQuantityModalOpen(false);
        setItemForQuantity(null);
    };

    const handleEditItem = () => {
        if (selectedItemIndex !== null) {
            const item = cartItems[selectedItemIndex];
            setItemForQuantity(item);
            setQuantityModalOpen(true);
        }
    };
    
    const handleDeleteItem = () => {
        if (selectedItemIndex !== null) {
            setSupervisorAction({
                description: `Remover "${cartItems[selectedItemIndex].name}"`,
                onAuthorize: () => {
                    setCartItems(prev => prev.filter((_, i) => i !== selectedItemIndex));
                    setSelectedItemIndex(null);
                }
            })
            setSupervisorModalOpen(true);
        }
    };

    const handleDiscount = () => {
        if (selectedItemIndex !== null) {
            setSupervisorAction({
                description: `Aplicar desconto em "${cartItems[selectedItemIndex].name}"`,
                onAuthorize: () => {
                   alert('Funcionalidade de desconto a ser implementada!');
                }
            })
            setSupervisorModalOpen(true);
        }
    }
    
    const handlePaymentSuccess = () => {
        setPaymentModalOpen(false);
        resetSale();
    };
    
    if (!currentUser) {
        return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
    }

    return (
        <div className="bg-gray-900 text-white h-screen flex flex-col p-4 font-sans">
            <header className="flex justify-between items-center pb-3 mb-3 border-b border-gray-700">
                <div className="text-2xl font-bold">
                    Tuzo<span className="text-blue-400">POS</span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <div className="font-semibold">{currentUser}</div>
                        <div className="text-xs text-gray-400">Operador</div>
                    </div>
                    <button onClick={handleLogout} className="bg-red-600 hover:bg-red-500 p-2 rounded-md">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    </button>
                </div>
            </header>

            <main className="flex-grow grid grid-cols-12 grid-rows-6 gap-4 overflow-hidden">
                <div className="col-span-7 row-span-6">
                    <VirtualReceipt 
                        cartItems={cartItems} 
                        selectedItemIndex={selectedItemIndex}
                        onSelectItem={setSelectedItemIndex}
                    />
                </div>
                <div className="col-span-5 row-span-4">
                    <KeypadPanel 
                        onInput={handleKeypadInput}
                        onEnter={handleKeypadEnter}
                        onClear={handleKeypadClear}
                        onPayment={() => setReviewModalOpen(true)}
                        inputValue={inputValue}
                        isCartEmpty={cartItems.length === 0}
                    />
                </div>
                <div className="col-span-5 row-span-2">
                   <QuickFunctions 
                        onSearch={() => setSearchModalOpen(true)}
                        onEdit={handleEditItem}
                        onDelete={handleDeleteItem}
                        onDiscount={handleDiscount}
                        onSuspend={() => alert('Funcionalidade de suspender a ser implementada!')}
                        onManager={() => alert('Funcionalidade de gerente a ser implementada!')}
                        isItemSelected={selectedItemIndex !== null}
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
                onClose={() => { setQuantityModalOpen(false); setItemForQuantity(null); }}
                onConfirm={handleQuantityConfirm}
                item={itemForQuantity}
            />

            <ReviewModal
                isOpen={isReviewModalOpen}
                onClose={() => setReviewModalOpen(false)}
                onConfirm={() => { setReviewModalOpen(false); setPaymentModalOpen(true); }}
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

            {supervisorAction && (
                <SupervisorModal
                    isOpen={isSupervisorModalOpen}
                    onClose={() => { setSupervisorModalOpen(false); setSupervisorAction(null); }}
                    onAuthorize={() => {
                        supervisorAction.onAuthorize();
                        setSupervisorModalOpen(false);
                        setSupervisorAction(null);
                    }}
                    actionDescription={supervisorAction.description}
                />
            )}
        </div>
    );
};

export default App;
