import Image from "next/image";

import styles from './MissionPlanet.module.css';

export default function MissionPlanet({ id, titleSVGProps, planetSVGProps, textProps, hoverToReadSVGProps }) {
    return (
        <div className={styles.missionPlanet}>
            <Image 
                className={styles.missionPlanetTitle} 
                style={{ ...titleSVGProps }}
                src={titleSVGProps.svg} 
                alt={id} 
                width={titleSVGProps.width} height={titleSVGProps.height} 
            />

            <div 
                className={styles.missionPlanetImgContainer}
                style={{ ...planetSVGProps }}
            >
                <Image 
                    className={`
                        ${styles.missionPlanetImg} 
                        ${planetSVGProps.svgHover != null && styles.animate}
                        ${planetSVGProps.doesHaveHalo && styles.missionPlanetImgHalo}
                    `} 
                    src={planetSVGProps.svg} 
                    alt={`${id} Planet`}
                    width={planetSVGProps.width} height={planetSVGProps.height} 
                />

                {planetSVGProps.svgHover != null && 
                    <Image 
                        className={styles.missionPlanetImgAlt} 
                        src={planetSVGProps.svgHover} 
                        alt={`${id} Planet Hover`}
                        width={planetSVGProps.width} height={planetSVGProps.height} 
                    />
                }

                <p 
                    className={styles.missionPlanetText}
                    style={{ ...textProps }}
                >
                    {textProps.text}
                </p>
            </div>

            <Image 
                className={styles.missionPlanetHoverToRead} 
                style={{ ...hoverToReadSVGProps }}
                src={hoverToReadSVGProps.svg}
                alt="Hover to Read" 
                width={hoverToReadSVGProps.width} height={hoverToReadSVGProps.height} 
            />
        </div>
    )
}