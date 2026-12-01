import React, {
  createContext,
  useState
} from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts(prev => [...prev, product]);
  };

  const deleteProduct = (id) => {
    setProducts(prev =>
      prev.filter(item => item.id !== id)
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        deleteProduct
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};