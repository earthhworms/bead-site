import Link from "next/link";
import Image from "next/image";
import styles from "./not-found.module.css";

import Marquee from "@/components/Marquee/Marquee";

export default function NotFound() {
    return (

        <div>
            <main className={styles.container}>

            <span className={styles.errorCode}>ERROR 404</span>

            <h1>LOST?</h1>

            <p>Find your way back</p>

            <Link href="/" className="pillButtonPink">
                FOLLOW THE TOTEM
                <Image
                    src="/totemIcon.svg"
                    alt=""
                    width={28}
                    height={28}
                />
            </Link>


        </main>

        <Marquee />
        </div>

        
    );
}