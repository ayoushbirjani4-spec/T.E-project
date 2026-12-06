import { createContext, useContext } from 'react';

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const currency = 'PKR';

  const formatPrice = (pkrAmount = 0) => {
    const num = Math.round(Number(pkrAmount) || 0);
    return `Rs. ${num.toLocaleString('en-PK')}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
}
