import styles from "./page.module.css";

import Image from "next/image";
import Link from "next/link";

import Marquee from "@/components/Marquee/Marquee";

export default function About() {
    return (

        <div>

            {/*
█   ▄▀▄ █▄ █ █▀▄ ▀█▀ █▄ █ █▀▀ 
█▄▄ █▀█ █ ▀█ █▄▀ ▄█▄ █ ▀█ █▄█ 
*/}

            <section className={styles.landing}>
                <Image
                    src="/images/aboutLandingImage.png"
                    alt=""
                    width={360}
                    height={396}
                    priority
                    className="boxShadow"
                />
                <h1 className={styles.visuallyHidden}>Bunny On A Bender</h1>
                <Image
                    src="/images/aboutTitle.png"
                    alt=""
                    width={353}
                    height={100}
                    priority
                />
                <button className="roundedCornersPink">VISIT SHOP</button>

                {/*
█ █ █ ▄▀▄ █ █ █▀▀ 
▀▄▀▄▀ █▀█ ▀▄▀ ██▄ 
*/}

                <div className={`${styles.waveContainer} ${styles.landingWaveBottomPos}`}>
                    <div className={styles.waveTrack}>
                        <Image
                            src="/waveFromBottomDark.svg"
                            alt=""
                            width={1361}
                            height={9}
                            className={styles.wave}
                        />

                        <Image
                            src="/waveFromBottomDark.svg"
                            alt=""
                            width={1361}
                            height={9}
                            className={styles.wave}
                        />
                    </div>
                </div>
            </section>

            {/*
█▀█ █ █ █▀█
█▄█ █▄█ █▀▄
█▄ ▄█ ▀█▀ █▀▀ █▀▀ ▀█▀ █▀█ █▄ █ 
█ ▀ █ ▄█▄ ▄██ ▄██ ▄█▄ █▄█ █ ▀█ 
*/}

            <section className={styles.ourMissionSection}>
                <div className={styles.ourMissionContainer}>
                    <Image
                        src="/images/ourMissionImage.png"
                        alt="Image of a corset"
                        width={345}
                        height={443}
                    />
                    <div className={styles.ourMissionListContainer}>
                        <div>
                            <h4>01</h4>
                            <h2>INSPIRE CREATIVITY</h2>
                            <p>
                                We strive to make clothing cute, creative, and made to stand out
                            </p>
                        </div>

                        <span className="partitionLinePurple"></span>

                        <div>
                            <h4>02</h4>
                            <h2>REMAIN SUSTAINABLE</h2>
                            <p>
                                We prioritize repurposed materials and thoughtful production to reduce waste whenever possible.
                            </p>
                        </div>

                        <span className="partitionLinePurple"></span>

                        <div>
                            <h4>03</h4>
                            <h2>REDEFINE FASHION</h2>
                            <p>
                                We want to change the way people think about fashion, and show that it can be fun, expressive, and sustainable all at.
                            </p>
                        </div>
                    </div>
                    <button className="roundedCornersWhite">SHOP CLOTHES</button>
                </div>
            </section>


            {/*
█ █ █ ▄▀▄ █ █ █▀▀ 
▀▄▀▄▀ █▀█ ▀▄▀ ██▄ 
*/}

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

            {/*
█▄▄ ▀█▀ █▀█ █▀▀ █▀█ ▄▀▄ █▀█ █▄█ ▀▄▀ 
█▄█ ▄█▄ █▄█ █▄█ █▀▄ █▀█ █▀▀ █ █  █
*/}

            <section className={styles.biographySection}>
                <div className={styles.biographyContainer}>
                    <Image
                        src="/images/biographyImage.png"
                        alt="Me riding a fake dinosaur model"
                        width={345}
                        height={419}
                        className="boxShadow"
                    />
                    <div>
                        <h2>WHO I AM</h2>
                        <p>My name is <b>Bunny/Peach</b>! In 2022, my older sister invited me to go to my first ever rave- EDC Orlando. Since then,
                            I’ve absolutely fallen in love with it all. The people who become family, the music, the energy, and  especially the artistic side of it.
                            <br></br>
                            <br></br>
                            Since then, <b>I’ve been to numerous festivals throughout the years, including Lost Lands 🦖 , Okeechobee, Dancefestopia, and dozens more.</b>
                            <br></br>
                            <br></br>
                            I love how raving has allowed me to tap into my creative side, and I love how much it’s taken over my life. I started with just creating trinkets to give away to friends I might meet at festivals, but it very quickly  made me realize my love for art and creating.</p>
                    </div>
                </div>
            </section>


            {/*
█ █ █ ▄▀▄ █ █ █▀▀ 
▀▄▀▄▀ █▀█ ▀▄▀ ██▄ 
*/}

            <div className={styles.waveContainer}>
                <div className={styles.waveTrack}>
                    <Image
                        src="/waveFromTopLight.svg"
                        alt=""
                        width={1361}
                        height={9}
                        className={styles.wave}
                    />

                    <Image
                        src="/waveFromTopLight.svg"
                        alt=""
                        width={1361}
                        height={9}
                        className={styles.wave}
                    />
                </div>
            </div>


            {/*
█▀▄ ▀█▀ █▀▀ █▀▀ █▀█ █ █ █▀▀ █▀█ ▀▄▀ 
█▄▀ ▄█▄ ▄██ █▄▄ █▄█ ▀▄▀ ██▄ █▀▄  █ 
*/}

            <section className={styles.discoverySection}>
                <div className={styles.discoveryContainer}>
                    <Image
                        src="/images/discoveryImage.png"
                        alt="Portrait of me by a window during golden hour"
                        width={345}
                        height={421}
                    />
                    <div>
                        <h2>DISCOVERY, NOT COMFORMITY</h2>
                        <p>
                            Most fashion isn’t made with individuality in mind. It’s made to be mass produces, rushed, and replaced even faster
                            <br />
                            <br />
                            Large retailers want you buying what everyone else is wearing.
                            <br />
                            <br />
                            <b>Bunny on a bender was made to do things different.</b>
                            <br />
                            <br />
                            This brand is for people who want to discover their style instead of being told what it should look like.
                        </p>
                    </div>
                </div>
            </section>


            {/*
█▄ ▄█ ▄▀▄ █▀█ █▀█  █ █ █▀▀ █▀▀ 
█ ▀ █ █▀█ █▀▄ █▄▀▄ █▄█ ██▄ ██▄ 
*/}

            <Marquee />



{/*======================================================================================================================================================================*/}
        </div>
    );
}