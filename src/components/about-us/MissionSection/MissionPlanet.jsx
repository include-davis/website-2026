import Image from "next/image";

import styles from './MissionPlanet.module.css';

export default function MissionPlanet({ id, style, titleSVGProps, planetSVGProps, textProps, hoverToReadSVGProps }) {
    return (
        <div 
            className={styles.missionPlanet}
            style={{...style }}
        >
            <Image 
                className={styles.missionPlanetTitle} 
                style={{ ...titleSVGProps.style }}
                src={titleSVGProps.svg} 
                alt={id} 
                width={titleSVGProps.style.width} height={titleSVGProps.style.height}
            />

            <div 
                className={styles.missionPlanetImgContainer}
                style={{ ...planetSVGProps.style }}
            >
                <Image 
                    className={`
                        ${styles.missionPlanetImg} 
                        ${planetSVGProps.svgHover != null && styles.animate}
                        ${planetSVGProps.doesHaveHalo && styles.missionPlanetImgHalo}
                    `} 
                    src={planetSVGProps.svg} 
                    alt={`${id} Planet`}
                    width={planetSVGProps.style.width} height={planetSVGProps.style.height}
                />

                {planetSVGProps.svgHover != null && 
                    // Hover SVG should be the same width and height so it just uses the regular SVG style values
                    <Image 
                        className={styles.missionPlanetImgAlt} 
                        src={planetSVGProps.svgHover} 
                        alt={`${id} Planet Hover`}
                        width={planetSVGProps.style.width} height={planetSVGProps.style.height}
                    />
                }

                <p 
                    className={styles.missionPlanetText}
                    style={{ ...textProps.style }}
                >
                    {textProps.text}
                </p>
            </div>

            <Image 
                className={styles.missionPlanetHoverToRead} 
                style={{ ...hoverToReadSVGProps.style }}
                src={hoverToReadSVGProps.svg}
                alt="Hover to Read" 
                width={hoverToReadSVGProps.style.width} height={hoverToReadSVGProps.style.height}
            />
        </div>
    )
}