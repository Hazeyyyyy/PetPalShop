import { createContext, useState } from 'react';
import { addToCart, getCart, updateCartItem, removeCartItem } from '../api/cartApi';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchCart = async (userId) => {
        try {
            setLoading(true);

            const response = await getCart(userId);

            setCart(response.items || []);
        } catch (error) {
            console.error('Failed to load cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const addProductToCart = async (userId, productId, quantity = 1) => {
        await addToCart(userId, productId, quantity);
        await fetchCart(userId);
    };

    const changeQuantity = async (userId, cartItemId, quantity) => {
        await updateCartItem(userId, cartItemId, quantity);
        await fetchCart(userId);
    };

    const deleteCartItem = async (userId, cartItemId) => {
        await removeCartItem(userId, cartItemId);
        await fetchCart(userId);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                loading,
                fetchCart,
                addProductToCart,
                changeQuantity,
                deleteCartItem
            }}
        >
            {children}
        </CartContext.Provider>
    );
};