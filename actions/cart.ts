"use server";

import { cookies } from "next/headers";
import { shopify } from "@/lib/shopify";

const CART_COOKIE = "shopifyCartId";

interface Money {
    amount: string;
    currencyCode: string;
}

interface ProductImage {
    url: string;
    altText: string | null;
}

export interface Cart {
    checkoutUrl: string;
    totalQuantity: number;
    cost: {
        subtotalAmount: Money;
        totalAmount: Money;
    };
    lines: {
        nodes: {
            id: string;
            quantity: number;
            cost: {
                totalAmount: Money;
            };
            merchandise: {
                id: string;
                title: string;
                image: ProductImage | null;
                product: {
                    title: string;
                    handle: string;
                    featuredImage: ProductImage | null;
                    media: {
                        nodes: {
                            image?: ProductImage | null;
                        }[];
                    };
                };
            };
        }[];
    };
}

type ShopifyCart = Cart & { id: string };

type CartResult = {
    cart: ShopifyCart | null;
    userErrors: { message: string }[];
};

const CART_FIELDS = `
    id
    checkoutUrl
    totalQuantity
    cost {
        subtotalAmount {
            amount
            currencyCode
        }
        totalAmount {
            amount
            currencyCode
        }
    }
    lines(first: 100) {
        nodes {
            id
            quantity
            cost {
                totalAmount {
                    amount
                    currencyCode
                }
            }
            merchandise {
                ... on ProductVariant {
                    id
                    title
                    image {
                        url
                        altText
                    }
                    product {
                        title
                        handle
                        featuredImage {
                            url
                            altText
                        }
                        media(first: 10) {
                            nodes {
                                ... on MediaImage {
                                    image {
                                        url
                                        altText
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
`;


// FETCH CART

async function fetchCart(cartId: string) {
    const response = await shopify.request<{
        cart: ShopifyCart | null;
    }>(`
        query GetCart($cartId: ID!) {
            cart(id: $cartId) {
                ${CART_FIELDS}
            }
        }
    `, {
        variables: { cartId }
    });

    if (response.data?.cart === undefined) {
        throw new Error("Unable to retrieve cart.");
    }

    return response.data.cart;
}


// HANDLE CART MUTATIONS

async function mutateCart(
    operation: string,
    query: string,
    variables: Record<string, unknown>
): Promise<Cart> {

    const response = await shopify.request<
        Record<string, CartResult>
    >(query, { variables });

    const result = response.data?.[operation];

    if (!result?.cart || result.userErrors.length) {
        throw new Error("Unable to update Shopify cart.");
    }

    const cookieStore = await cookies();

    cookieStore.set(CART_COOKIE, result.cart.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30
    });

    const { id, ...cart } = result.cart;

    return cart;
}


// GET CART

export async function getCart(): Promise<Cart | null> {
    const cookieStore = await cookies();
    const cartId = cookieStore.get(CART_COOKIE)?.value;

    if (!cartId) return null;

    const result = await fetchCart(cartId);

    if (!result) {
        cookieStore.delete(CART_COOKIE);
        return null;
    }

    const { id, ...cart } = result;

    return cart;
}


// ADD PRODUCT

export async function addToCart(variantId: string) {
    const cookieStore = await cookies();
    const cartId = cookieStore.get(CART_COOKIE)?.value;

    const lines = [{
        merchandiseId: variantId,
        quantity: 1
    }];

    if (cartId && await fetchCart(cartId)) {
        return mutateCart(
            "cartLinesAdd",
            `
                mutation AddToCart(
                    $cartId: ID!,
                    $lines: [CartLineInput!]!
                ) {
                    cartLinesAdd(cartId: $cartId, lines: $lines) {
                        cart {
                            ${CART_FIELDS}
                        }
                        userErrors {
                            message
                        }
                    }
                }
            `,
            { cartId, lines }
        );
    }

    return mutateCart(
        "cartCreate",
        `
            mutation CreateCart($lines: [CartLineInput!]!) {
                cartCreate(input: { lines: $lines }) {
                    cart {
                        ${CART_FIELDS}
                    }
                    userErrors {
                        message
                    }
                }
            }
        `,
        { lines }
    );
}


// UPDATE QUANTITY

export async function updateCartQuantity(
    lineId: string,
    quantity: number
) {
    if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Invalid quantity.");
    }

    const cookieStore = await cookies();
    const cartId = cookieStore.get(CART_COOKIE)?.value;

    if (!cartId) throw new Error("Cart not found.");

    return mutateCart(
        "cartLinesUpdate",
        `
            mutation UpdateCart(
                $cartId: ID!,
                $lines: [CartLineUpdateInput!]!
            ) {
                cartLinesUpdate(cartId: $cartId, lines: $lines) {
                    cart {
                        ${CART_FIELDS}
                    }
                    userErrors {
                        message
                    }
                }
            }
        `,
        {
            cartId,
            lines: [{ id: lineId, quantity }]
        }
    );
}


// REMOVE PRODUCT

export async function removeFromCart(lineId: string) {
    const cookieStore = await cookies();
    const cartId = cookieStore.get(CART_COOKIE)?.value;

    if (!cartId) throw new Error("Cart not found.");

    return mutateCart(
        "cartLinesRemove",
        `
            mutation RemoveFromCart(
                $cartId: ID!,
                $lineIds: [ID!]!
            ) {
                cartLinesRemove(
                    cartId: $cartId,
                    lineIds: $lineIds
                ) {
                    cart {
                        ${CART_FIELDS}
                    }
                    userErrors {
                        message
                    }
                }
            }
        `,
        {
            cartId,
            lineIds: [lineId]
        }
    );
}