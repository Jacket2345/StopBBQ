import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function SparksBackground() {
  const [sparks, setSparks] = useState<{ id: number; left: number; size: number; delay: number; duration: number; sway: number; color1: string; color2: string }[]>([]);

  useEffect(() => {
    const initialSparks = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1.5 + Math.random() * 3,
      delay: Math.random() * 10,
      duration: 4 + Math.random() * 6,
      sway: (Math.random() - 0.5) * 150,
      color1: Math.random() > 0.5 ? '#FFD700' : '#FFFCE0',
      color2: Math.random() > 0.5 ? '#FF4500' : '#E63900'
    }));
    setSparks(initialSparks);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen opacity-70">
      {sparks.map((spark) => (
        <motion.div
          key={spark.id}
          className="absolute rounded-full"
          style={{
            left: `${spark.left}%`,
            width: spark.size,
            height: spark.size * (2 + Math.random() * 2), // Elongated spark
            background: spark.color1,
            boxShadow: `0 0 ${spark.size * 5}px ${spark.size}px ${spark.color2}`,
            willChange: 'transform, opacity'
          }}
          initial={{ y: '110vh', opacity: 0, scale: 0, x: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 1, 0.8, 0],
            scale: [0, 1.5, 0.8, 0],
            x: [0, spark.sway / 2, -spark.sway / 2, spark.sway],
            rotate: [0, 20, -20, 10]
          }}
          transition={{
            duration: spark.duration,
            delay: spark.delay,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
}
