"use client";

import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useRef,
    type ReactNode
} from "react";

import {
    getCart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    type Cart
} from "@/actions/cart";

interface CartContextType {
    cart: Cart | null;
    isOpen: boolean;
    loading: boolean;
    error: string;

    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;

    addItem: (variantId: string) => Promise<void>;
    updateQuantity: (lineId: string, quantity: number) => Promise<void>;
    removeItem: (lineId: string) => Promise<void>;
    checkout: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(
    undefined
);

export function CartProvider({ children }: { children: ReactNode }) {

    const [cart, setCart] = useState<Cart | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const busy = useRef(false);

    const openCart = () => setIsOpen(true);
    const closeCart = () => setIsOpen(false);
    const toggleCart = () => setIsOpen(previous => !previous);


    // HANDLE CART REQUESTS

    const run = useCallback(async (
        operation: () => Promise<Cart | null>
    ) => {
        if (busy.current) return;

        busy.current = true;
        setLoading(true);
        setError("");

        try {
            const updatedCart = await operation();
            setCart(updatedCart);
        } catch {
            setError("Unable to update your cart. Please try again.");
        } finally {
            busy.current = false;
            setLoading(false);
        }
    }, []);


    // RESTORE CART ON PAGE LOAD

    useEffect(() => {
        void run(getCart);
    }, [run]);


    // ADD PRODUCT

    async function addItem(variantId: string) {
        openCart();
        await run(() => addToCart(variantId));
    }


    // UPDATE QUANTITY

    async function updateQuantity(
        lineId: string,
        quantity: number
    ) {
        await run(() =>
            quantity <= 0
                ? removeFromCart(lineId)
                : updateCartQuantity(lineId, quantity)
        );
    }


    // REMOVE PRODUCT

    async function removeItem(lineId: string) {
        await run(() => removeFromCart(lineId));
    }


    // CHECKOUT

    async function checkout() {
        await run(async () => {
            const currentCart = await getCart();

            if (!currentCart?.totalQuantity) {
                return currentCart;
            }

            window.location.assign(currentCart.checkoutUrl);

            return currentCart;
        });
    }


    return (
        <CartContext.Provider value={{
            cart,
            isOpen,
            loading,
            error,
            openCart,
            closeCart,
            toggleCart,
            addItem,
            updateQuantity,
            removeItem,
            checkout
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart must be used within CartProvider"
        );
    }

    return context;
}