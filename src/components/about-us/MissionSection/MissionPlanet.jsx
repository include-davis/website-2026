import Image from "next/image";

import styles from './MissionPlanet.module.css';

export default function MissionPlanet({ id, titleSVGProps, planetSVGProps, textProps, hoverToReadSVGProps }) {
    return (
        <div className={styles.missionPlanet}>
            <Image 
                className={styles.missionPlanetTitle} 
                style={{ ...titleSVGProps }}
                src={titleSVGProps.svgSrc} 
                alt={id} 
                width={titleSVGProps.width} height={titleSVGProps.height} 
            />

            <div 
                className={styles.missionPlanetImgContainer}
                style={{ ...planetSVGProps }}
            >
                <Image 
                    className={`${styles.missionPlanetImg} ${planetSVGProps.svgSrcHover != null ? styles.animate : ''}`} 
                    src={planetSVGProps.svgSrc} 
                    alt={`${id} Planet`}
                    width={planetSVGProps.width} height={planetSVGProps.height} 
                />

                {planetSVGProps.svgSrcHover != null && 
                    <Image 
                        className={styles.missionPlanetImgAlt} 
                        src={planetSVGProps.svgSrcHover} 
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
                src={hoverToReadSVGProps.svgSrc}
                alt="Hover to Read" 
                width={hoverToReadSVGProps.width} height={hoverToReadSVGProps.height} 
            />
        </div>
    )
}