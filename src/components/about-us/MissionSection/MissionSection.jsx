import Image from "next/image";

import MissionPlanet from "./MissionPlanet";

import { MISSION_PLANETS_DATA } from "@/data/MissionPlanetsData";

import styles from "./MissionSection.module.css"

export default function MissionSection() {
    return (
        <section className={styles.missionSection}>
            <div className={styles.textSection}>
                <h2 className={styles.header}>Our Mission</h2>

                <div className={styles.descriptionSection}>
                    <p>Include at Davis is a student-run organization at UC Davis dedicated to designing and building creative digital solutions that have a positive social impact. </p>
                    <p>We connect passionate student designers and developers with local non-profits, student clinics, and small businesses to provide high quality websites, completely free of charge. Our dual mission is to empower our members with hands-on, real-world experience while helping community organizations thrive in the digital world.</p>
                </div>
            </div>

            <div className={styles.interactableSection}>
                {MISSION_PLANETS_DATA.map(planetData => (
                    <MissionPlanet key={planetData.id} {...planetData} />
                ))}
            </div>

            <Image className={`${styles.starIcon} ${styles.starIcon1}`} src={"/images/about-us/stars_1.svg"} alt="Stars" width={201.99} height={208.67} />
            <Image className={`${styles.starIcon} ${styles.starIcon2}`} src={"/images/about-us/stars_2.svg"} alt="Stars" width={201.99} height={264.1} />
        </section>
    )
}