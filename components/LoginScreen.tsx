import React, { useState } from 'react';

interface LoginScreenProps {
    onLoginSuccess: (user: string) => void;
}

const CORRECT_PIN = '1234';

const LoginScreen = ({ onLoginSuccess }: LoginScreenProps) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');

    const handleInput = (value: string) => {
        if (pin.length < 4) {
            setPin(p => p + value);
            setError('');
        }
    };

    const handleBackspace = () => {
        setPin(p => p.slice(0, -1));
        setError('');
    };

    const handleLogin = () => {
        if (pin === CORRECT_PIN) {
            onLoginSuccess('Caixa 01'); // Hardcoded user
        } else {
            setError('PIN Incorreto. Tente novamente.');
            setPin('');
        }
    };

    return (
        <div className="bg-gray-900 min-h-screen flex items-center justify-center">
            <div className="w-full max-w-xs bg-gray-800 rounded-lg shadow-xl p-8">
                <h1 className="text-2xl font-bold text-white text-center mb-2">TuzoPOS</h1>
                <p className="text-gray-400 text-center mb-6">Insira o seu PIN de acesso</p>

                <div className="flex justify-center items-center space-x-2 mb-4">
                    {[0, 1, 2, 3].map(i => (
                        <div key={i} className={`w-4 h-4 rounded-full ${pin.length > i ? 'bg-green-400' : 'bg-gray-600'}`}></div>
                    ))}
                </div>

                {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                
                <div className="grid grid-cols-3 gap-3">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(num => (
                        <button key={num} onClick={() => handleInput(num)} className="bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg text-2xl h-16 transition-colors">
                            {num}
                        </button>
                    ))}
                     <div /> {/* Placeholder for alignment */}
                    <button onClick={() => handleInput('0')} className="bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg text-2xl h-16 transition-colors">
                        0
                    </button>
                    <button onClick={handleBackspace} className="bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg text-2xl h-16 transition-colors">
                        ⌫
                    </button>
                </div>

                <button 
                    onClick={handleLogin} 
                    disabled={pin.length !== 4}
                    className="w-full mt-6 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg text-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                    Entrar
                </button>
            </div>
        </div>
    );
};

export default LoginScreen;
