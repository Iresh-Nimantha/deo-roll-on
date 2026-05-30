import { createContext, useContext, useState, ReactNode } from 'react';
import { products } from '../data';

interface ProductContextType {
  index: number;
  setIndex: (index: number) => void;
  direction: number;
  setDirection: (direction: number) => void;
  product: typeof products[0];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const product = products[index];

  return (
    <ProductContext.Provider value={{ index, setIndex: (i) => setIndex((i + products.length) % products.length), direction, setDirection, product }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
    const context = useContext(ProductContext);
    if (!context) throw new Error('useProduct must be used within ProductProvider');
    return context;
};
