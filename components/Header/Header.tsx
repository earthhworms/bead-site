"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";
import { useCart } from "@/context/CartContext";

export default function Header() {

    const { openCart } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={styles.header}>

            <div className={styles.headerContainer}>

                <Link href="/">
                    <Image
                        src="/logo.svg"
                        alt="Logo"
                        width={53}
                        height={58}
                    />
                </Link>

                <button
                    type="button"
                    className={styles.burgerButton}
                    onClick={() => setMenuOpen(previous => !previous)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                >
                    <Image
                        src="/burgerIcon.svg"
                        alt=""
                        width={18}
                        height={14}
                    />
                </button>

                <nav className={styles.navContainer}>
                    <ul>
                        <li><Link href="/shop">SHOP</Link></li>
                        <li><Link href="/about">ABOUT</Link></li>
                    </ul>
                </nav>

                <button
                    type="button"
                    onClick={() => {
                        setMenuOpen(false);
                        openCart();
                    }}
                    className={styles.cartButton}
                    aria-label="Open shopping cart"
                >
                    <Image
                        src="/bagIcon.svg"
                        alt=""
                        width={23.65}
                        height={24.14}
                    />
                </button>

            </div>

            <nav
                id="mobile-menu"
                className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""
                    }`}
                inert={!menuOpen}
                aria-label="Mobile navigation"
            >
                <div className={styles.mobileMenuInner}>
                    <ul>
                        <li>
                            <Link href="/shop" onClick={() => setMenuOpen(false)}>
                                SHOP
                            </Link>
                        </li>

                        <li>
                            <Link href="/accessories" onClick={() => setMenuOpen(false)}>
                                ACCESSORIES
                            </Link>
                        </li>

                        <li>
                            <Link href="/clothing" onClick={() => setMenuOpen(false)}>
                                CLOTHING
                            </Link>
                        </li>

                        <li>
                            <Link href="/about" onClick={() => setMenuOpen(false)}>
                                ABOUT
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>

            <div className={styles.waveContainer}>
                <div className={styles.waveTrack}>
                    <Image
                        src="/waveFromTopDark.svg"
                        alt=""
                        width={1361}
                        height={9}
                        className={styles.wave}
                    />

                    <Image
                        src="/waveFromTopDark.svg"
                        alt=""
                        width={1361}
                        height={9}
                        className={styles.wave}
                    />
                </div>
            </div>

        </header>
    );
}