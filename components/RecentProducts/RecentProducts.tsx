import Image from "next/image";
import Link from "next/link";
import { getRecentProducts } from "@/lib/shopify";
import styles from "./RecentProducts.module.css";

type ProductEdge = {
    node: {
        id: string;
        title: string;
        handle: string;
        featuredImage?: {
            url: string;
            altText?: string | null;
        } | null;
        priceRange: {
            minVariantPrice: {
                amount: string;
                currencyCode: string;
            };
        };
    };
};


export default async function RecentProducts() {
    const products = await getRecentProducts();

    return (
        <section className={styles.section}>
            <h2>RECENT <br /> PRODUCTS</h2>

            <div className={styles.carousel}>
                {products.map(({ node }: ProductEdge) => (
                    <Link
                        href={`/products/${node.handle}`}
                        key={node.id}
                        className={styles.card}
                    >
                        {node.featuredImage?.url && (
                            <Image
                                src={node.featuredImage.url}
                                alt={node.featuredImage.altText || node.title}
                                width={300}
                                height={300}
                                className={styles.image}
                            />
                        )}

                        <h4>{node.title}</h4>

                        <h3>
                            ${node.priceRange.minVariantPrice.amount}
                        </h3>
                    </Link>
                ))}
            </div>
        </section>
    );
}