/** 
 * @typedef {Object} StyleData
 * @property {number} [top]
 * @property {number} [bottom]
 * @property {number} [left]
 * @property {number} [right]
 * 
 * @property {number} [marginTop]
 * @property {number} [marginBottom]
 * @property {number} [marginLeft]
 * @property {number} [marginRight]
 * 
 * @property {number} [width]
 * @property {number} [height]
 */

/** 
 * @typedef {Object} SVGProps
 * @property {string} svg
 * @property {StyleData} style
 */

/** 
 * @typedef {Object} TextProps
 * @property {string} text
 * @property {StyleData} style
 */

/** 
 * @typedef {Object} PlanetSVGProps
 * @property {string} svg
 * @property {string | null} svgHover
 * @property {boolean} doesHaveHalo
 * @property {StyleData} style
 */

/** 
 * @typedef {Object} PlanetData
 * @property {string} id
 * @property {StyleData} style - This is used to for positioning the entire Planet component
 * @property {SVGProps} titleSVGProps - Top/Bottom positioning for the `titleSVG` will be handled by the `planetSVG` to ensure that all children are within the Planet's width and height
 * @property {PlanetSVGProps} planetSVGProps - Top/Bottom positioning for the `titleSVG` will be handled by the `planetSVG` to ensure that all children are within the Planet's width and height
 * @property {TextProps} textProps
 * @property {SVGProps} hoverToReadSVGProps
 */

/** @type {PlanetData[]} */
export const MISSION_PLANETS_DATA = [
    {
        id: "Community",
        style: {
            marginLeft: 15.12,
            width: 326.39,
            height: 376.88
        },
        titleSVGProps: {
            svg: "/images/about-us/mission/community-title.svg",
            style: {
                left: 12.26,
                width: 172.65,
                height: 103.54
            }
        },
        planetSVGProps: {
            svg: "/images/about-us/mission/community-planet.svg",
            svgHover: null,
            doesHaveHalo: false,
            style: {
                top: 41.57,
                width: 326.39,
                height: 311.19
            }
        },
        textProps: {
            text: "Become part of a community of people who share the same interests and goals",
            style: {
                top: 108.75,
                left: 41.88,
                width: 245
            }
        },
        hoverToReadSVGProps: {
            svg: "/images/about-us/mission/community-hover-to-read.svg",
            style: {
                top: 41.57 + 311.19 + 1.05,         // There needs to be 1.05 spacing between `planetSVG` and this so to ensure that you add the top value + `planetSVG`'s height
                right: 101.72,
                width: 123.81,
                height: 23.08
            }
        }
    },
    {
        id: "Education",
        style: {
            marginLeft: 220.5,
            marginTop: 59.15,
            width: 348.32,
            height: 345.77
        },
        titleSVGProps: {
            svg: "/images/about-us/mission/education-title.svg",
            style: {
                left: 57.75,
                width: 164.54,
                height: 57.81
            }
        },
        planetSVGProps: {
            svg: "/images/about-us/mission/education-planet.svg",
            svgHover: "/images/about-us/mission/education-planet-hover.svg",
            doesHaveHalo: true,
            style: {
                top: 42.16,
                width: 348.32,
                height: 293
            }
        },
        textProps: {
            text: "Learn from peers and leaders, by sharing ideas and growing",
            style: {
                top: 116,
                left: 33.32,
                width: 262
            }
        },
        hoverToReadSVGProps: {
            svg: "/images/about-us/mission/education-hover-to-read.svg",
            style: {
                top: 42.16 + 209.56,                                 // This adds `planetSVG`'s top value to this to offset marginTop
                left: 224.11,
                width: 87.09,
                height: 94.05
            }
        }
    },
    {
        id: "Innovation",
        style: {
            marginTop: 64.64,
            marginLeft: 215.74,
            width: 313.71,
            height: 311.84
        },
        titleSVGProps: {
            svg: "/images/about-us/mission/innovation-title.svg",
            style: {
                left: 52.86,
                width: 175.81,
                height: 57.93
            }
        },
        planetSVGProps: {
            svg: "/images/about-us/mission/innovation-planet.svg",
            svgHover: "/images/about-us/mission/innovation-planet-hover.svg",
            doesHaveHalo: true,
            style: {
                top: 36.8,
                width: 313.71,
                height: 250
            }
        },
        textProps: {
            text: "Gain hands on experience working in a team environment, challenging one’s skills",
            style: {
                top: 70,
                left: 45.86,
                width: 218
            }
        },
        hoverToReadSVGProps: {
            svg: "/images/about-us/mission/innovation-hover-to-read.svg",
            style: {
                top: 36.8 + 244,                                 // This adds `planetSVG`'s top value to this to offset marginTop
                left: 77.03,
                width: 114.65,
                height: 31.04
            }
        }
    },
    {
        id: "Mentorship",
        style: {
            marginTop: 102.64,
            marginLeft: 158.53,
            width: 302.74,
            height: 363.41
        },
        titleSVGProps: {
            svg: "/images/about-us/mission/mentorship-title.svg",
            style: {
                left: 62.56,
                width: 183.05,
                height: 49.83
            }
        },
        planetSVGProps: {
            svg: "/images/about-us/mission/mentorship-planet.svg",
            svgHover: null,
            doesHaveHalo: false,
            style: {
                top: 43.25,
                width: 302.74,
                height: 300.8
            }
        },
        textProps: {
            text: "Gather better ideas with the help of experienced members who will guide you in the process of self discovery",
            style: {
                top: 83.5,
                left: 30.9,
                width: 245
            }
        },
        hoverToReadSVGProps: {
            svg: "/images/about-us/mission/mentorship-hover-to-read.svg",
            style: {
                top: 43.25 + 258.55,                                 // This adds `planetSVG`'s top value to this to offset marginTop
                right: 14.61,
                width: 111.7,
                height: 61.6
            }
        }
    },
]