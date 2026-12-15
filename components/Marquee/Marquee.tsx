import styles from "./Marquee.module.css";

export default function Marquee() {
    const text = "RAVE ✱ GEAR ✱ ACCESSORIES ✱ CLOTHES ✱";

    return (
        <div className={styles.marquee}>
            <div className={styles.track}>
                <span className={styles.marqueeText}>{text}</span>
                <span className={styles.marqueeText} aria-hidden="true">{text}</span>
            </div>
        </div>
    );
}