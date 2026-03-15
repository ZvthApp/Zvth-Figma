import { motion } from "motion/react";
import { useEffect } from "react";
import zvthLogo from "figma:asset/9e01192205f3695339676b590705c3656629972e.png";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center overflow-hidden select-none">
      {/* Animated orange gradient ripple */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.1, 0.2, 0.1, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: "radial-gradient(circle at center, #FF9F4A 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6">
        {/* Logo with animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <img src={zvthLogo} alt="Zvth Logo" className="w-32 h-32 sm:w-40 sm:h-40" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="mt-6 text-[#FF9F4A] text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Show your vibe to the world.
        </motion.p>

        {/* Loading indicator */}
        <motion.div
          className="mt-8 flex gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-[#FF9F4A]"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}