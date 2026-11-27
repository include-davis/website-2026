import HeroSection from '@/components/about-us/HeroSection';

import styles from './page.module.css';

export default function AboutUsPage() {
    return (
        <div className={styles.pageContainer}>
            <HeroSection />
        </div>
    )
}