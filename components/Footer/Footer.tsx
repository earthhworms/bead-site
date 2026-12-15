import Link from "next/link"
import Image from "next/image"
import styles from "./Footer.module.css"


export default function Footer() {
    return (
        <footer className={styles.footerSection}>
            <div className={styles.footerContainer}>
                <Link href="#">
                    <Image
                        src="/logo.svg"
                        alt="Logo"
                        width={76}
                        height={83}
                    />
                </Link>

                <Image
                    src="/images/footerImgMobile.png"
                    alt="Text that says Thanks for Checking us Out"
                    width={339}
                    height={204}
                    className={styles.thanksImage}
                />

                <nav>
                    <ul className={styles.footerNavigation}>
                        <li><Link href="/accessories">Accessories</Link></li>
                        <li><Link href="/clothing">Clothing</Link></li>
                        <li><Link href="/about">About</Link></li>
                        <li><Link href="/shipping-policy">Shipping Policy</Link></li>
                        <li><Link href="/return-policy">Return Policy</Link></li>
                    </ul>
                </nav>

                <div className={styles.footerSocials}>
                    <Link href="https://www.instagram.com/bunnyonabender">
                        <Image
                            src="/instaIcon.svg"
                            alt="Instagram Logo"
                            width={40}
                            height={40}
                        />
                    </Link>

                    <Link href="https://www.depop.com/bunnyonabender/">
                        <Image
                            src="/depopIcon.svg"
                            alt="Depop Logo"
                            width={40}
                            height={40}
                        />
                    </Link>
                </div>
            </div>
            
            
        </footer>
    )
}