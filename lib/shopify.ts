import { createStorefrontApiClient } from "@shopify/storefront-api-client";

export const shopify = createStorefrontApiClient({
    storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!,
    apiVersion: "2026-10",
    publicAccessToken:
        process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN!,
});

{/* 
FETCH RECENT PRODUCTS FOR RecentProducts.tsx    
*/}

export async function getRecentProducts() {
    const response = await shopify.request(`
        query {
            products(first: 10, sortKey: CREATED_AT, reverse: true) {
                edges {
                    node {
                        id
                        title
                        handle
                        featuredImage {
                            url
                            altText
                        }
                        priceRange {
                            minVariantPrice {
                                amount
                                currencyCode
                            }
                        }
                    }
                }
            }
        }
    `);

    console.log("RECENT PRODUCTS DATA:", JSON.stringify(response.data, null, 2));
    console.log("RECENT PRODUCTS ERRORS:", response.errors);

    return response.data?.products?.edges ?? [];
}

export interface ProductVariant {
    id: string;
    title: string;
    availableForSale: boolean;
    price: {
        amount: string;
        currencyCode: string;
    };
}

export async function getProductByHandle(handle: string) {
    const response = await shopify.request(`
        query GetProduct($handle: String!) {
            product(handle: $handle) {
                id
                title
                handle
                description

                featuredImage {
                    url
                    altText
                    width
                    height
                }

                images(first: 50) {
                    nodes {
                        id
                        url
                        altText
                        width
                        height
                    }
                }

                variants(first: 50) {
                    nodes {
                        id
                        title
                        availableForSale
                        price {
                            amount
                            currencyCode
                        }
                    }
                }
            }
        }
    `, {
        variables: { handle }
    });

    if (response.errors || !response.data?.product) {
        console.error("Shopify Product Error:", {
            handle,
            errors: response.errors,
            data: response.data
        });

        return null;
    }

    return response.data.product;
}