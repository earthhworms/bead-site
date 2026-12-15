import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css"

import RecentProducts from "@/components/RecentProducts/RecentProducts";
import Marquee from "@/components/Marquee/Marquee";
import Dropdown from "@/components/Dropdown/Dropdown";
import LandingProductCTA from "@/components/LandingProductCTA/LandingProductCTA";
import { getProductByHandle } from "@/lib/shopify";

export default async function Home() {

  const perler = await getProductByHandle(
        "edc-perler-bundle"
    );

  return (
    <div>

{/*
█   ▄▀▄ █▄ █ █▀▄ ▀█▀ █▄ █ █▀▀ 
█▄▄ █▀█ █ ▀█ █▄▀ ▄█▄ █ ▀█ █▄█ 
*/}

      <section className={styles.landing}>
        <h1 className={styles.visuallyHidden}>Hand Made Rave Gear</h1>
        <Image
          src="/images/title.png"
          alt=""
          width={291}
          height={304}
          priority
          className={styles.heroTitleImage}
        />
        <h2 className={styles.visuallyHidden}>For Ravers, By A Raver</h2>
        <Image
          src="/images/titleCaption.png"
          alt=""
          width={251}
          height={56}
          priority
          className={styles.heroTitleImage}
        />
        <button className="roundedCornersPink">SHOP ITEMS</button>

{/*
█   ▄▀▄ █▄ █ █▀▄ ▀█▀ █▄ █ █▀▀ 
█▄▄ █▀█ █ ▀█ █▄▀ ▄█▄ █ ▀█ █▄█ 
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
█▀▀ █ █ █▀▀ ▀█▀ ▄▀▄ ▀█▀ █▄ █ ▄▀▄ █▄▄ █   █▀▀ 
▄██ █▄█ ▄██  █  █▀█ ▄█▄ █ ▀█ █▀█ █▄█ █▄▄ ██▄  
*/}


      <section className={styles.sustainableSection}>
        <div className={styles.sustainableContainer}>
          <Image
            className={styles.sustainableImage}
            src="/images/sustainableImg.png"
            alt="Photo of 3 skirts"
            width={345}
            height={365}
          >
          </Image>
          <div className={styles.sustainableTextbox}>
            <h2>SUSTAINABLE RAVE GEAR</h2>
            <p>
              Most fashion you see in stores is made unethically — from questionable sourcing to wasteful fast-fashion production designed to be thrown away after a few wears. 
              <br />
              <br />
              Our pieces are made differently: created to stand out, last longer, and help reduce waste while still delivering the bold, expressive ravewear you actually want to wear.
            </p>
          </div>
        </div>
      </section>


{/*
█▀█ █▀▀ █▀▀ █▀▀ █▄ █ ▀█▀ 
█▀▄ ██▄ █▄▄ ██▄ █ ▀█  █  
█▀█ █▀█ █▀█ █▀▄ █ █ █▀▀ ▀█▀ █▀▀ 
█▀▀ █▀▄ █▄█ █▄▀ █▄█ █▄▄  █  ▄██ 
*/}
    
      <RecentProducts />


{/*
█ █ █ ▄▀▄ █ █ █▀▀ 
▀▄▀▄▀ █▀█ ▀▄▀ ██▄ 
*/}



      <div className={styles.waveContainer}>
        <div className={styles.waveTrack}>
          <Image
            src="/waveFromBottomPink.svg"
            alt=""
            width={1361}
            height={9}
            className={styles.wave}
          />

          <Image
            src="/waveFromBottomPink.svg"
            alt=""
            width={1361}
            height={9}
            className={styles.wave}
          />
        </div>
      </div>

{/*
█▀█ █▀▀ █▀▀ ▀▄▀ █▀▀ █   █▀▀ █▀▄ 
█▀▄ ██▄ █▄▄  █  █▄▄ █▄▄ ██▄ █▄▀ 
*/}

      <section className={styles.recycledSection}>
        <div className={styles.recycledContainer}>
          <Image
            src="/images/recycledImage.png"
            alt="image of skirt"
            width={344}
            height={300}
            className={styles.recycledImage}>

          </Image>
          <div className={styles.recycledTextBox}>
            <h2>MADE WITH RECYCLED MATERIAL RIGHT IN THE U.S.</h2>
            <p>All clothing is made from thrifted materials, cut and upcycled into new pieces. <b>Every scrap is used--nothing goes to waste.</b></p>
            <button className="roundedCornersWhite">SHOP CLOTHES</button>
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
            src="/waveFromTopPink.svg"
            alt=""
            width={1361}
            height={9}
            className={styles.wave}
          />

          <Image
            src="/waveFromTopPink.svg"
            alt=""
            width={1361}
            height={9}
            className={styles.wave}
          />
        </div>
      </div>

{/*
█▀▀ ▄▀▄ █▀▀ █▄█ ▀█▀ █▀█ █▄ █
█▀  █▀█ ▄██ █ █ ▄█▄ █▄█ █ ▀█
█▀▀ ▀█▀ ▄▀▄ 
█▄▄  █  █▀█ 
*/}


      <section className={styles.fashionCtaSection}>
        <div className={styles.fashionCtaContainer}>
          <h2>WANT TO AVOID FAST FASHION?</h2>
          <button className="roundedCornersTransparent">SEE ALL</button>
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
█▀▄ █▀█ █▀█ █▀█ █▀▄ █▀█ █ █ █ █▄ █ 
█▄▀ █▀▄ █▄█ █▀▀ █▄▀ █▄█ ▀▄▀▄▀ █ ▀█ 
█▀▀ ▀█▀ ▄▀▄ 
█▄▄  █  █▀█ 
*/}

      <section className={styles.dropdownCtaSection}>
        <div className={styles.dropdownCtaContainer}>
          <Image
            src={
                perler?.featuredImage?.url ??
                perler?.media?.nodes?.[0]?.image?.url ??
                "/images/dropdownCtaImg.png"
            }
            alt={perler?.title ?? "Product image"}
            width={345}
            height={326}
            className={styles.dropdownCtaImage}
          />

          <div className={styles.dropdownMenu}>
            <h2>{perler?.title ?? "Handmade Perler Art"}</h2>

            <Dropdown
                title="MADE BY HAND"
                description="Every piece is individually made using perler beads, bringing creativity to life with attention to detail."
            />

            <span className="partitionLinePurple"></span>

            <Dropdown
                title="PLAYFUL & UNIQUE DESIGNS"
                description="From colorful characters to bold patterns, find a piece that reflects your personality and complements your rave outfit"
            />

            <span className="partitionLinePurple"></span>

            <Dropdown
                title="MADE FOR THE RAVE"
                description="Express yourself on the dance floor with colorful, eye catching accessories that bring a little extra personality to every festival"
            />

            {perler?.variants?.nodes && (
                <LandingProductCTA
                    variants={perler.variants.nodes}
                />
            )}
          </div>
            
        </div>
        
      </section>

{/*

*/}


{/*
█▄ ▄█ ▄▀▄ █▀█ █▀█  █ █ █▀▀ █▀▀ 
█ ▀ █ █▀█ █▀▄ █▄▀▄ █▄█ ██▄ ██▄ 
*/}

        <Marquee />

















    </div>
  );
}
