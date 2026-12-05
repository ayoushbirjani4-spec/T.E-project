import { createContext, useContext, useState } from 'react';

const CurrencyContext = createContext(null);
const PKR_RATE = 278;

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(
    () => localStorage.getItem('khazaano_currency') || 'USD'
  );

  const toggleCurrency = () => {
    const next = currency === 'USD' ? 'PKR' : 'USD';
    setCurrency(next);
    localStorage.setItem('khazaano_currency', next);
  };

  const formatPrice = (usdAmount = 0) => {
    const num = Number(usdAmount) || 0;
    if (currency === 'PKR') {
      const pkr = Math.round(num * PKR_RATE);
      return `Rs. ${pkr.toLocaleString()}`;
    }
    return `$${num.toFixed(2)}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
}
