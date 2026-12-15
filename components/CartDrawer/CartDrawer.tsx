"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import styles from "./CartDrawer.module.css";

function formatPrice(amount: string, currency: string) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency
    }).format(Number(amount));
}

export default function CartDrawer() {
    const {
        cart,
        isOpen,
        closeCart,
        loading,
        error,
        updateQuantity,
        removeItem,
        checkout
    } = useCart();

    const items = cart?.lines.nodes ?? [];

    return (
        <>
            <div
                className={`${styles.backdrop} ${
                    isOpen ? styles.backdropOpen : ""
                }`}
                onClick={closeCart}
                aria-hidden="true"
            />

            <aside
                className={`${styles.cartDrawer} ${
                    isOpen ? styles.cartDrawerOpen : ""
                }`}
                aria-label="Shopping cart"
                inert={!isOpen}
            >
                <div className={styles.cartHeader}>
                    <h2>YOUR CART ({cart?.totalQuantity ?? 0})</h2>

                    <button
                        type="button"
                        onClick={closeCart}
                        aria-label="Close cart"
                    >
                        ×
                    </button>
                </div>

                <span className="partitionLinePurple" />

                {error && <p role="alert">{error}</p>}

                <div className={styles.cartItems}>

                    {loading && items.length === 0 && (
                        <p>Loading cart...</p>
                    )}

                    {!loading && items.length === 0 && (
                        <p>Your cart is empty.</p>
                    )}

                    {items.map(item => {
                        const product = item.merchandise.product;

                        const image =
                            item.merchandise.image ??
                            product.featuredImage ??
                            product.media?.nodes?.find(
                                media => media.image
                            )?.image;

                        return (
                            <div
                                key={item.id}
                                className={styles.cartItem}
                            >
                                {image && (
                                    <Image
                                        src={image.url}
                                        alt={image.altText ?? product.title}
                                        width={100}
                                        height={120}
                                        className={styles.productImage}
                                    />
                                )}

                                <div className={styles.productDetails}>
                                    <h4>{product.title}</h4>

                                    {item.merchandise.title !== "Default Title" && (
                                        <p>{item.merchandise.title}</p>
                                    )}

                                    <p>
                                        {formatPrice(
                                            item.cost.totalAmount.amount,
                                            item.cost.totalAmount.currencyCode
                                        )}
                                    </p>

                                    <div className={styles.productControls}>
                                        <div className={styles.quantitySelector}>
                                            <button
                                                type="button"
                                                disabled={loading}
                                                aria-label="Decrease quantity"
                                                onClick={() => updateQuantity(
                                                    item.id,
                                                    item.quantity - 1
                                                )}
                                            >
                                                −
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                type="button"
                                                disabled={loading}
                                                aria-label="Increase quantity"
                                                onClick={() => updateQuantity(
                                                    item.id,
                                                    item.quantity + 1
                                                )}
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            className={styles.removeButton}
                                            disabled={loading}
                                            onClick={() => removeItem(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className={styles.cartFooter}>
                    <span className="partitionLinePurple" />

                    <div className={styles.subtotal}>
                        <h4>SUBTOTAL</h4>

                        <h4>
                            {cart
                                ? formatPrice(
                                    cart.cost.subtotalAmount.amount,
                                    cart.cost.subtotalAmount.currencyCode
                                )
                                : "$0.00"
                            }
                        </h4>
                    </div>

                    <p>Shipping and taxes calculated at checkout.</p>

                    <button
                        type="button"
                        className="pillButtonPink"
                        disabled={loading || !cart?.totalQuantity}
                        onClick={checkout}
                    >
                        CHECKOUT
                    </button>
                </div>
            </aside>
        </>
    );
}