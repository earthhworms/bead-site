"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Dropdown.module.css";

interface DropdownProps {
    title: string;
    description: string;
}

export default function Dropdown({
    title,
    description
}: DropdownProps) {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.dropdownMenu}>
            <h4>
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    className={styles.dropdownMenuButton}
                >
                    <h4>{title}</h4>

                    <Image
                        src="/arrowIcon.svg"
                        alt=""
                        width={23.65}
                        height={24.14}
                        className={`${styles.dropdownArrow} ${
                            isOpen ? styles.rotated : ""
                        }`}
                    />
                </button>
            </h4>

            <div
                className={`${styles.dropdownContent} ${
                    isOpen ? styles.dropdownOpen : ""
                }`}
                inert={!isOpen}
            >
                <div>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
}