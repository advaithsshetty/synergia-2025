import { Fragment, useState, useEffect } from "react";
import { motion } from "framer-motion";
import HomeString from "./Animations/HomeString";

export default function Logo({ position }) {
  const [fadeIn, setFadeIn] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const clsGradients = {
    "cls-1": "#fff",
    "cls-2": "#fff",
    "cls-3": "url(#linear-gradient)",
    "cls-4": "url(#linear-gradient-6)",
    "cls-5": "url(#linear-gradient-5)",
    "cls-6": "url(#linear-gradient-2)",
    "cls-7": "url(#linear-gradient-7)",
    "cls-8": "url(#linear-gradient-3)",
    "cls-9": "url(#linear-gradient-4)",
  };

  const drawAndFill = {
    hidden: { pathLength: 0, fillOpacity: 0 },
    visible: ({ i, cls }) => {
      const delay = i * 0.1;
      const color = clsGradients[cls] || "#fff";

      return {
        pathLength: 1,
        fillOpacity: 1,
        fill: color,
        stroke: color,
        strokeWidth: 3,
        transition: {
          pathLength: { delay, duration: 1.2, ease: "easeInOut" },
          fillOpacity: { delay: delay + 1.2, duration: 0.8, ease: "easeInOut" },
        },
      };
    },
  };

  useEffect(() => {
    setFadeIn(true);
    const timeout = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <Fragment>
      <HomeString />

      <div className="relative w-3/5 max-w-md z-10 flex justify-center items-center">
        <div
          className="absolute w-screen h-screen"
          style={{
            background:
              "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 10%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0) 50%)",
          }}
        />

        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 790.46 501.71"
          className={`absolute transition-opacity duration-500 select-none -mt-44 ${
            fadeIn ? "opacity-100" : "opacity-0"
          }`}
          style={{ x: position }}
          initial="hidden"
          animate="visible"
        >
          <defs>
            <style>
              {`
              .cls-1 {
        font-family: Gineso-ConBol, Gineso;
        font-size: 179.11px;
        stroke: #fff; 
        stroke-width: 3px;
        fill: none;
        stroke-dasharray: 600; 
        stroke-dashoffset: 600;
        animation: drawFill 3s ease forwards;
      }
        @keyframes drawFill {
  0% {
    stroke-dashoffset: 600; 
    fill: none;
    opacity: 0;
  }
  60% {
    stroke-dashoffset: 0; 
    fill: none;
    opacity: 1;
  }
  100% {
    stroke-dashoffset: 0;
    fill: #fff; 
    opacity: 1;
  }
}

      .cls-1, .cls-2 {
        fill: #fff;
      }

      .cls-3 {
        fill: url(#linear-gradient);
      }

      .cls-3, .cls-4, .cls-5, .cls-6, .cls-2, .cls-8, .cls-2, .cls-9 {
        stroke-width: 0px;
      }

      .cls-4 {
        fill: url(#linear-gradient-6);
      }

      .cls-5 {
        fill: url(#linear-gradient-5);
      }

      .cls-6 {
        fill: url(#linear-gradient-2);
      }

      .cls-7 {
        fill: url(#linear-gradient-7);
      }

      .cls-8 {
        fill: url(#linear-gradient-3);
      }

      .cls-9 {
        fill: url(#linear-gradient-4);
      }
              `}
            </style>

            <linearGradient
              id="linear-gradient"
              x1="533.72"
              y1="153.26"
              x2="663.08"
              y2="153.26"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#53c373" />
              <stop offset="1" stopColor="#1acf10" />
            </linearGradient>
            <linearGradient
              id="linear-gradient-2"
              x1="637.38"
              y1="197.41"
              x2="556.35"
              y2="86.27"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#ffe600" />
              <stop offset="1" stopColor="#aff500" />
            </linearGradient>
            <linearGradient
              id="linear-gradient-3"
              x1="562.3"
              y1="251.44"
              x2="663.89"
              y2="75.18"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#ffe600" />
              <stop offset=".27" stopColor="#97c777" />
              <stop offset=".49" stopColor="#3593cd" />
              <stop offset="1" stopColor="#0030ff" />
            </linearGradient>
            <linearGradient
              id="linear-gradient-4"
              x1="724.03"
              y1="152.94"
              x2="471.37"
              y2="204.16"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#7f10d6" />
              <stop offset="1" stopColor="#0030ff" />
            </linearGradient>
            <linearGradient
              id="linear-gradient-5"
              x1="487.06"
              y1="160.59"
              x2="709.73"
              y2="160.59"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#ff6b00" />
              <stop offset="1" stopColor="#cc01ff" />
            </linearGradient>
            <linearGradient
              id="linear-gradient-6"
              x1="526.41"
              y1="159.22"
              x2="620.62"
              y2="159.22"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#f1b01b" />
              <stop offset="1" stopColor="#ff6b00" />
            </linearGradient>
            <linearGradient
              id="linear-gradient-7"
              x1="460.72"
              y1="159.22"
              x2="736.08"
              y2="159.22"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#53c373" />
              <stop offset="1" stopColor="#f1b01b" />
            </linearGradient>
          </defs>

          <g id="Synergia_25_white" data-name="Synergia 25 white">
            <g>
              <g>
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 0, cls: "cls-2" }}
                  className="cls-2"
                  d="M112.28,186.3h-55.4c-3.58,0-6.89.28-9.91.83-3.03.56-5.68,1.45-7.97,2.69-2.29,1.24-4.08,2.81-5.37,4.72-1.3,1.92-1.95,4.17-1.95,6.76s.86,4.97,2.59,6.76c1.73,1.79,4.08,3.31,7.04,4.54,2.96,1.24,6.42,2.32,10.38,3.24,3.95.93,8.15,1.82,12.6,2.69,6.3,1.24,12.78,2.66,19.45,4.26,6.67,1.61,12.75,3.92,18.25,6.95,5.49,3.03,10,6.95,13.53,11.77,3.52,4.82,5.28,11.06,5.28,18.71,0,7.04-1.61,13.03-4.82,17.97-3.21,4.94-7.5,8.99-12.88,12.14-5.37,3.15-11.61,5.47-18.71,6.95-7.1,1.48-14.48,2.22-22.14,2.22H0v-24.64h65.22c3.7,0,7.1-.28,10.19-.83,3.09-.56,5.8-1.39,8.15-2.5,2.35-1.11,4.17-2.53,5.47-4.26,1.3-1.73,1.95-3.83,1.95-6.3,0-2.84-.9-5.22-2.69-7.13-1.79-1.91-4.2-3.55-7.23-4.91-3.03-1.36-6.55-2.5-10.56-3.43-4.02-.93-8.24-1.88-12.69-2.87-6.3-1.36-12.72-2.9-19.27-4.63-6.55-1.73-12.54-4.11-17.97-7.13-5.44-3.02-9.88-6.95-13.34-11.77-3.46-4.82-5.19-10.99-5.19-18.53,0-6.79,1.45-12.63,4.35-17.51,2.9-4.88,6.82-8.89,11.77-12.04,4.94-3.15,10.62-5.47,17.05-6.95,6.42-1.48,13.09-2.19,20.01-2.32h57.07v24.55Z"
                />
                <motion.polygon
                  variants={drawAndFill}
                  custom={{ i: 1, cls: "cls-2" }}
                  className="cls-2"
                  points="160.64 165.37 196.12 221.5 231.6 165.37 262.91 165.37 209.55 242.81 209.55 295.06 182.69 295.06 182.69 242.81 129.33 165.37 160.64 165.37"
                />
                <motion.polygon
                  variants={drawAndFill}
                  custom={{ i: 2, cls: "cls-2" }}
                  className="cls-2"
                  points="114.32 432.3 114.32 455.28 3.7 455.28 3.7 325.58 113.02 325.58 113.02 348.55 30.57 348.55 30.57 378.94 100.79 378.94 100.79 401.91 30.57 401.91 30.57 432.3 114.32 432.3"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 3, cls: "cls-2" }}
                  className="cls-2"
                  d="M137.85,325.58h74.67c6.42.12,12.14,1.36,17.14,3.71,5,2.35,9.17,5.38,12.51,9.08,3.34,3.71,5.86,7.91,7.6,12.6,1.73,4.7,2.59,9.51,2.59,14.45,0,3.95-.56,7.85-1.67,11.68-1.11,3.83-2.78,7.41-5,10.75-2.22,3.33-5,6.39-8.34,9.17-3.34,2.78-7.23,4.97-11.67,6.58l38.35,51.68h-33.72l-33.62-50.03h-31.97v50.03h-26.86v-129.7ZM164.71,382.28h40.33c3.22,0,6.04-.47,8.46-1.4,2.41-.94,4.4-2.22,5.95-3.84,1.55-1.62,2.73-3.43,3.53-5.43.8-2,1.21-4.06,1.21-6.18s-.4-4.18-1.21-6.18c-.8-2-1.98-3.81-3.53-5.43-1.55-1.62-3.53-2.9-5.95-3.84-2.41-.94-5.23-1.41-8.46-1.41h-40.33v33.72Z"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 4, cls: "cls-2" }}
                  className="cls-2"
                  d="M395.39,383.2v72.07h-61.51c-10.25-.37-19.27-2.44-27.05-6.21-7.78-3.77-14.33-8.68-19.64-14.73-5.31-6.05-9.33-12.88-12.04-20.47-2.72-7.6-4.08-15.41-4.08-23.44s1.36-15.68,4.08-23.35c2.72-7.66,6.73-14.51,12.04-20.57,5.31-6.05,11.86-10.96,19.64-14.73,7.78-3.77,16.8-5.84,27.05-6.21h59.1v22.97h-58.18c-5.93,0-11.12,1.2-15.56,3.61-4.45,2.41-8.15,5.56-11.12,9.45-2.96,3.89-5.19,8.37-6.67,13.43-1.48,5.07-2.22,10.19-2.22,15.38s.74,10.25,2.22,15.19c1.48,4.94,3.67,9.36,6.58,13.25,2.9,3.89,6.51,7.07,10.84,9.54,4.32,2.47,9.39,3.77,15.19,3.89h35.76v-30.2h-30.02v-18.9h55.58Z"
                />
                <motion.polygon
                  variants={drawAndFill}
                  custom={{ i: 5, cls: "cls-2" }}
                  className="cls-2"
                  points="422.25 365.42 449.11 382.28 449.11 455.28 422.25 455.28 422.25 365.42"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 6, cls: "cls-2" }}
                  className="cls-2"
                  d="M616.79,455.27l-59.66-131.55h-28.72l-19.38,42.72c-35.84-23.96-65.08-48.83-89.56-71.39v-129.7h-26.96v104.42c-31.35-32.3-56.48-66.19-80.5-104.61l-.19.18h-27.61v129.7h26.87v-83.93c53.06,73.99,101.87,122.73,186.9,179.69l-29.23,64.45h28.53l23.04-50.49c18.44,10.99,38.2,21.63,59.3,31.63l8.63,18.86h28.53ZM531.32,380.71l11.36-24.93,19.64,42.91c-10.73-5.83-21.11-11.83-31.01-17.98Z"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 7, cls: "cls-3" }}
                  className="cls-3"
                  d="M534.23,144.81c-1.05-1.82-.43-4.14,1.39-5.19,44.38-25.62,101.33-10.36,126.95,34.02,1.05,1.82.43,4.14-1.39,5.19-1.82,1.05-4.14.43-5.19-1.39-23.53-40.75-75.82-54.76-116.57-31.23-1.82,1.05-4.14.43-5.19-1.39Z"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 8, cls: "cls-6" }}
                  className="cls-6"
                  d="M562.43,89.67c.85-2.35,3.45-3.56,5.8-2.7,57.33,20.86,86.99,84.48,66.12,141.8-.85,2.35-3.45,3.56-5.8,2.7-2.35-.85-3.56-3.45-2.7-5.8,19.16-52.64-8.08-111.05-60.72-130.21-2.35-.85-3.56-3.45-2.7-5.8Z"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 9, cls: "cls-8" }}
                  className="cls-8"
                  d="M634.3,73.2c2.79-1.02,5.88.42,6.9,3.22,24.84,68.25-10.47,143.97-78.72,168.81-2.79,1.02-5.88-.42-6.9-3.22-1.02-2.79.42-5.88,3.22-6.9,62.66-22.81,95.09-92.35,72.28-155.01-1.02-2.79.42-5.88,3.22-6.9Z"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 10, cls: "cls-9" }}
                  className="cls-9"
                  d="M704.32,126.14c3.07,1.77,4.12,5.69,2.35,8.76-43.23,74.88-139.31,100.62-214.19,57.39-3.07-1.77-4.12-5.69-2.35-8.76s5.69-4.12,8.76-2.35c68.75,39.69,156.98,16.05,196.67-52.7,1.77-3.07,5.69-4.12,8.76-2.35Z"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 11, cls: "cls-5" }}
                  className="cls-5"
                  d="M709.61,230.51c.73,4.15-2.04,8.11-6.19,8.84-101.36,17.87-198.37-50.05-216.24-151.41-.73-4.15,2.04-8.11,6.19-8.84,4.15-.73,8.11,2.04,8.84,6.19,16.41,93.07,105.48,155.44,198.56,139.03,4.15-.73,8.11,2.04,8.84,6.19Z"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 12, cls: "cls-4" }}
                  className="cls-4"
                  d="M618.49,315.19c-3.23,3.84-8.96,4.35-12.8,1.12-93.86-78.76-106.15-219.2-27.39-313.07,3.23-3.84,8.96-4.35,12.8-1.12,3.84,3.23,4.35,8.96,1.12,12.8-72.32,86.19-61.04,215.15,25.15,287.47,3.84,3.23,4.35,8.96,1.12,12.8Z"
                />
                <motion.path
                  variants={drawAndFill}
                  custom={{ i: 13, cls: "cls-7" }}
                  className="cls-7"
                  d="M471.53,296.9c-5.97,0-10.82-4.84-10.82-10.82,0-145.87,118.67-264.55,264.54-264.55,5.97,0,10.82,4.84,10.82,10.82s-4.84,10.82-10.82,10.82c-133.94,0-242.91,108.97-242.91,242.91,0,5.97-4.84,10.82-10.82,10.82Z"
                />
              </g>
              {loaded && (
                <text className="cls-1" transform="translate(627.29 455.15)">
                  <tspan x="0" y="0">
                    25
                  </tspan>
                </text>
              )}
            </g>
          </g>
        </motion.svg>
      </div>
    </Fragment>
  );
}
