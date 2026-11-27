import Image from 'next/image';

import HeroSection from '@/components/about-us/HeroSection';

import styles from './page.module.css';

export default function AboutUsPage() {
    return (
        <div className={styles.pageContainer}>
            <Image className={styles.pageBackgroundImg} src={"/images/about-us/about-us-background.png"} priority fill />
            <Image className={styles.backgroundSwoopImg} src={"/images/about-us/background-swoosh.svg"} priority fill />

            <HeroSection />
        </div>
    )
}