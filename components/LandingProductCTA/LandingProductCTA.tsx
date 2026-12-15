"use client";

import { useState } from "react";
import type { ProductVariant } from "@/lib/shopify";
import { useCart } from "@/context/CartContext";
import styles from "./LandingProductCTA.module.css";

interface LandingProductCTAProps {
    variants: ProductVariant[];
}

export default function LandingProductCTA({
    variants
}: LandingProductCTAProps) {

    const { addItem, loading } = useCart();

    const [selectedId, setSelectedId] = useState(
        variants.find(variant => variant.availableForSale)?.id
        ?? variants[0]?.id
        ?? ""
    );

    const selectedVariant = variants.find(
        variant => variant.id === selectedId
    );

    async function handleAddToCart() {
        if (!selectedVariant?.availableForSale || loading) return;

        await addItem(selectedVariant.id);
    }

    return (
        <div className={styles.container}>
            <select
                className="pillSelectorButton"
                aria-label="Select tip type"
                value={selectedId}
                onChange={event => setSelectedId(event.target.value)}
            >
                {variants.map(variant => (
                    <option
                        key={variant.id}
                        value={variant.id}
                        disabled={!variant.availableForSale}
                    >
                        {variant.title}
                        {!variant.availableForSale && " - Sold out"}
                    </option>
                ))}
            </select>

            <button
                type="button"
                className="pillButtonPink"
                onClick={handleAddToCart}
                disabled={loading || !selectedVariant?.availableForSale}
            >
                {loading
                    ? "ADDING..."
                    : !selectedVariant?.availableForSale
                    ? "SOLD OUT"
                    : `ADD TO CART - ${Number(selectedVariant.price.amount).toFixed(2)}`
                }
            </button>
        </div>
    );
}