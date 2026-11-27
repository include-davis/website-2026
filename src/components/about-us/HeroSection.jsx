import Image from 'next/image';

import styles from './HeroSection.module.css';

export default function HeroSection() {
    return (
        <section className={styles.heroSection}>
                <div className={styles.textSection}>
                    <div className={styles.headerContainer}>
                        <h1 className={`${styles.header} ${styles.headerOutline}`}>
                            about <Image className={`${styles.headerHashtagIcon} ${styles.hidden}`} src="icons/include-hashtag.svg" alt='#include Hashtag Icon' width={67.5} height={67.5} />
                            include
                        </h1>
                        <h1 className={`${styles.header}`}>
                            about <Image className={styles.headerHashtagIcon} src="icons/include-hashtag.svg" alt='#include Hashtag Icon' width={67.5} height={65} />
                            include
                        </h1>
                    </div>

                    <p className={styles.description}>#include is a student organization based at the University of California, Davis dedicated to serving organizations across Yolo County.</p>
                </div>

            <Image className={styles.cluey} src={"/images/about-us/hero_cluey.svg"} alt="Cluey" width={286.54} height={303.53} />

            <Image className={styles.cloud1} src={"/images/about-us/cloud_1.svg"} alt="Cloud" width={115.89} height={71.12} />
            <Image className={styles.cloud2} src={"/images/about-us/cloud_2.svg"} alt="Cloud" width={190.81} height={106.95} />
            <Image className={styles.cloud3} src={"/images/about-us/cloud_3.svg"} alt="Cloud" width={190.81} height={106.95} />
            <Image className={styles.cloud4} src={"/images/about-us/cloud_4.svg"} alt="Cloud" width={151.99} height={85.19} />
            <Image className={styles.cloud5} src={"/images/about-us/cloud_5.svg"} alt="Cloud" width={115.88} height={71.12} />
        </section>
    )
}