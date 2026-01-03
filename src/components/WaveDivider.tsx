import { motion, useReducedMotion } from "framer-motion";

interface WaveDividerProps {
  variant?: "primary" | "silver";
  flip?: boolean;
}

export function WaveDivider({
  variant = "primary",
  flip = false,
}: WaveDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  const color =
    variant === "primary"
      ? "rgba(247, 173, 0, 0.08)"
      : "rgba(201, 209, 217, 0.06)";

  return (
    <div
      className={`relative w-full h-24 md:h-32 overflow-hidden ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden='true'>
      <svg
        viewBox='0 0 1440 120'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className='absolute bottom-0 w-full h-full'
        preserveAspectRatio='none'>
        <motion.path
          d='M0,40 C240,100 480,0 720,60 C960,120 1200,20 1440,80 L1440,120 L0,120 Z'
          fill={color}
          initial={{
            d: "M0,40 C240,100 480,0 720,60 C960,120 1200,20 1440,80 L1440,120 L0,120 Z",
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  d: [
                    "M0,40 C240,100 480,0 720,60 C960,120 1200,20 1440,80 L1440,120 L0,120 Z",
                    "M0,60 C240,20 480,80 720,40 C960,0 1200,100 1440,60 L1440,120 L0,120 Z",
                    "M0,40 C240,100 480,0 720,60 C960,120 1200,20 1440,80 L1440,120 L0,120 Z",
                  ],
                }
          }
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.path
          d='M0,60 C320,120 640,20 960,80 C1280,140 1440,60 1440,60 L1440,120 L0,120 Z'
          fill={
            variant === "primary"
              ? "rgba(247, 173, 0, 0.04)"
              : "rgba(201, 209, 217, 0.03)"
          }
          initial={{
            d: "M0,60 C320,120 640,20 960,80 C1280,140 1440,60 1440,60 L1440,120 L0,120 Z",
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  d: [
                    "M0,60 C320,120 640,20 960,80 C1280,140 1440,60 1440,60 L1440,120 L0,120 Z",
                    "M0,80 C320,20 640,100 960,40 C1280,80 1440,100 1440,80 L1440,120 L0,120 Z",
                    "M0,60 C320,120 640,20 960,80 C1280,140 1440,60 1440,60 L1440,120 L0,120 Z",
                  ],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </svg>
    </div>
  );
}
