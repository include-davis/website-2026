import Image from 'next/image';

import HeroSection from '@/components/about-us/HeroSection/HeroSection';
import MissionSection from '@/components/about-us/MissionSection/MissionSection';

import styles from './page.module.css';

export default function AboutUsPage() {
    return (
        <div className={styles.pageContainer}>
            <Image className={styles.pageBackgroundImg} src={"/images/about-us/background.png"} alt="Background" priority fill />
            <Image className={styles.backgroundSwoopImg} src={"/images/about-us/background-swoosh.svg"} alt="Background" priority fill />

            <HeroSection />
            <MissionSection />
        </div>
    )
}