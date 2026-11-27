import Image from 'next/image';

import HeroSection from '@/components/about-us/HeroSection/HeroSection';
import MissionSection from '@/components/about-us/MissionSection/MissionSection';

import styles from './page.module.css';

export default function AboutUsPage() {
    return (
        <div className={styles.pageContainer}>
            <div className={styles.background}></div>
            <Image className={styles.backgroundSwoopImg} src={"/images/about-us/background-swoosh.png"} alt="Background Swoosh" priority fill />

            <HeroSection />
            <MissionSection />
        </div>
    )
}