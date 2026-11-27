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
        </section>
    )
}