import Image from "next/image";

import styles from './MissionPlanet.module.css';

export default function MissionPlanet() {
    return (
        <div className={styles.missionPlanet}>
            <Image 
                className={styles.missionPlanetTitle} 
                src={"/images/about-us/mission/community-title.svg"} 
                alt="Community" 
                width={172.65} height={103.54} 
            />

            <div className={styles.missionPlanetImgContainer}>
                <Image 
                    className={`${styles.missionPlanetImg} ${styles.a}`} 
                    src={"/images/about-us/mission/community-planet.svg"} 
                    alt="Community Planet" 
                    width={326.39} height={311.19} 
                />

                <Image 
                    className={styles.missionPlanetImgAlt} 
                    src={"/images/about-us/mission/community-planet-hover.svg"} 
                    alt="Community Planet Hover" 
                    width={326.39} height={311.19} 
                />

                <p className={styles.missionPlanetText}>Become part of a community of people who share the same interests and goals </p>
            </div>

            <Image 
                className={styles.missionPlanetHoverToRead} 
                src={"/images/about-us/mission/community-hover-to-read.svg"} 
                alt="Hover to Read" 
                width={123.81} height={23.08} 
            />
        </div>
    )
}