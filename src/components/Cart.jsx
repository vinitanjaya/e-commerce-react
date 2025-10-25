import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) => 
                item.id === product.id ? {...item, quantity: item.quantity+1} : item);
            }else {
                return [...prevCart, { id: product.id, image: product.image, name: product.name, quantity: 1}];
            }
        });
    };

    const increaseQty = (id) => {
        setCart((prevCart) => 
            prevCart.map((item) => 
                item.id === id ? {...item, quantity: item.quantity + 1} : item)
        );
    };

    const decreaseQty = (id) => {
        setCart((prevCart) => 
            prevCart.map((item) => 
                item.id === id ? {...item, quantity: item.quantity - 1} : item).filter((item) => item.quantity > 0)
        );
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, increaseQty, decreaseQty }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);