import { useSpring, useScroll, useTransform, motion } from 'motion/react';

const starField = [
  [42, 105, 1.4], [138, 72, 1], [244, 180, 1.8], [366, 83, 1.2], [482, 210, 1],
  [596, 105, 1.5], [704, 162, 1], [824, 64, 1.8], [930, 192, 1.2], [1052, 92, 1],
  [1166, 148, 1.6], [1294, 76, 1], [1390, 204, 1.2], [78, 296, 1], [312, 288, 1.2],
  [516, 344, 1.5], [734, 274, 1], [1004, 328, 1.3], [1218, 294, 1], [1370, 386, 1.6],
  [162, 440, 1.2], [474, 472, 1], [884, 434, 1.4], [1110, 496, 1], [1326, 462, 1.2],
];

export function CosmicBackdrop() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { damping: 45, stiffness: 90 });
  const distantMountains = useTransform(smoothProgress, [0, 0.18], [0, 90]);
  const middleMountains = useTransform(smoothProgress, [0, 0.18], [0, 45]);
  const planets = useTransform(smoothProgress, [0, 0.18], [0, -55]);

  return (
    <div className="cosmic-backdrop" aria-hidden="true">
      <div className="cosmic-backdrop__sky" />
      <svg className="cosmic-backdrop__art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="cosmic-dust" width="176" height="144" patternUnits="userSpaceOnUse">
            <circle cx="18" cy="27" r="1.1" fill="#fff" />
            <circle cx="73" cy="56" r=".7" fill="#e2d9ff" />
            <circle cx="146" cy="17" r="1" fill="#ffd7f1" />
            <circle cx="121" cy="112" r=".8" fill="#fff" />
            <circle cx="42" cy="129" r=".7" fill="#e9ddff" />
            <circle cx="163" cy="75" r=".6" fill="#fff" />
          </pattern>
          <radialGradient id="cosmic-planet" cx="30%" cy="24%">
            <stop offset="0" stopColor="#d2fff5" />
            <stop offset="0.22" stopColor="#55d5c6" />
            <stop offset="0.58" stopColor="#236c83" />
            <stop offset="1" stopColor="#0b1837" />
          </radialGradient>
          <radialGradient id="cosmic-moon" cx="32%" cy="28%">
            <stop offset="0" stopColor="#d6d4e4" />
            <stop offset="0.65" stopColor="#8584a7" />
            <stop offset="1" stopColor="#34304f" />
          </radialGradient>
          <linearGradient id="cosmic-distant-ridge" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#433267" />
            <stop offset="1" stopColor="#19203d" />
          </linearGradient>
          <linearGradient id="cosmic-middle-ridge" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#27214c" />
            <stop offset="1" stopColor="#0b1329" />
          </linearGradient>
          <linearGradient id="cosmic-foreground" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#411d3b" />
            <stop offset="0.42" stopColor="#17132e" />
            <stop offset="1" stopColor="#070914" />
          </linearGradient>
          <linearGradient id="cosmic-water" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#111b39" />
            <stop offset="0.5" stopColor="#3cb8b4" />
            <stop offset="1" stopColor="#152240" />
          </linearGradient>
          <radialGradient id="cosmic-horizon-glow">
            <stop stopColor="#f08cbb" stopOpacity=".46" />
            <stop offset="1" stopColor="#f08cbb" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="820" cy="590" rx="720" ry="260" fill="url(#cosmic-horizon-glow)" />
        <rect width="1440" height="900" fill="url(#cosmic-dust)" opacity=".55" />
        <g className="cosmic-backdrop__stars">
          {starField.map(([cx, cy, radius], index) => (
            <circle
              key={`${cx}-${cy}`}
              className={`backdrop-star backdrop-star--${index % 4}`}
              cx={cx}
              cy={cy}
              r={radius}
            />
          ))}
        </g>

        <motion.g style={{ x: planets }}>
          <circle cx="306" cy="364" r="87" fill="url(#cosmic-moon)" />
          <ellipse cx="306" cy="364" rx="102" ry="24" fill="none" stroke="#e9c9ff" strokeOpacity=".24" transform="rotate(-18 306 364)" />
          <circle cx="744" cy="397" r="18" fill="#12152c" />
          <circle cx="1163" cy="446" r="13" fill="#111126" />
          <circle cx="1285" cy="252" r="7" fill="#111126" />
          <circle cx="163" cy="518" r="138" fill="url(#cosmic-planet)" />
          <circle cx="163" cy="518" r="139" fill="none" stroke="#70e6d4" strokeOpacity=".32" />
          <path d="M37 500c46-37 88-38 131-22 33 12 70 7 125-14" fill="none" stroke="#a9fff0" strokeOpacity=".14" strokeWidth="3" />
          <path d="M42 553c55-24 90-17 127 0 38 18 74 13 119-8" fill="none" stroke="#b1fff1" strokeOpacity=".12" strokeWidth="2" />
        </motion.g>

        <motion.g style={{ y: distantMountains }}>
          <path
            d="M0 620c30-13 51-38 82-41 24-3 39 26 63 22 28-5 37-69 66-75 31-6 44 58 76 58 34 0 42-100 75-105 34-5 47 80 80 83 32 3 48-69 78-73 32-4 42 84 77 87 30 3 43-66 74-70 31-3 42 52 75 54 34 2 47-93 80-98 34-5 46 72 79 76 31 4 46-68 77-72 32-4 43 57 76 60 33 3 47-77 79-82 31-5 45 70 78 74 31 4 48-62 78-66 31-4 44 45 73 48 32 3 45-77 77-82 32-5 46 61 77 64 30 3 45-48 73-54v381H0Z"
            fill="url(#cosmic-distant-ridge)"
          />
        </motion.g>

        <path d="M550 650c98-56 200-62 294-24 73 30 157 27 255-8l154 55-116 132H502Z" fill="url(#cosmic-water)" opacity=".72" />
        <path d="M660 683c129-22 209-19 318 9 84 21 170 10 244-14" fill="none" stroke="#63d6cc" strokeOpacity=".3" strokeWidth="3" />

        <motion.g style={{ y: middleMountains }}>
          <path
            d="M0 692c29-16 52-50 86-54 28-3 42 39 69 37 29-3 43-73 73-77 32-4 45 54 76 57 33 3 45-69 77-72 33-3 47 82 79 86 33 4 48-64 78-67 31-3 43 61 75 64 32 3 46-59 77-62 32-3 46 67 79 70 31 3 44-79 76-82 32-3 45 58 76 61 32 3 47-62 78-66 32-4 44 70 77 73 32 3 46-68 77-72 32-4 45 51 77 54 30 3 44-67 75-70 33-3 47 59 79 62 32 3 45-66 77-70 31-4 44 47 76 50v287H0Z"
            fill="url(#cosmic-middle-ridge)"
          />
        </motion.g>

        <path
          d="M0 748c25-12 44-38 72-40 25-2 37 29 62 28 28-1 48-58 76-61 29-3 41 47 69 50 31 3 48-59 77-62 30-3 42 67 72 71 29 4 44-39 72-42 29-3 42 46 72 49 30 3 44-55 73-58 30-3 42 52 72 55 31 3 46-65 76-68 30-3 43 50 73 53 29 3 43-39 72-42 29-3 44 44 73 47 30 3 45-56 74-59 29-3 42 45 71 48 29 3 43-48 72-51 28-3 41 34 69 37 27 3 41-39 72-43v235H0Z"
          fill="url(#cosmic-foreground)"
        />
        <path d="M0 813c150-51 256-11 368 29 114 40 222 26 333-8 118-36 213-29 329 7 143 44 259 19 410-28v87H0Z" fill="#090b19" opacity=".8" />
        <path d="M0 754c89-29 133-17 197 18M1120 746c97-42 181-34 320-12" fill="none" stroke="#ee678f" strokeOpacity=".46" strokeWidth="4" />
      </svg>
    </div>
  );
}
