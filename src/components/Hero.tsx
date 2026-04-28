import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 atmosphere-glow opacity-50"></div>
      
      {/* Background Smoke Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ willChange: "transform" }}>
        <div className="absolute -bottom-20 -left-20 w-[800px] h-[800px] rounded-full animate-smoke" style={{ background: 'radial-gradient(circle, rgba(180,160,150,0.25) 0%, transparent 70%)', animationDelay: '0s', willChange: 'transform, opacity' }}></div>
        <div className="absolute top-20 -right-20 w-[700px] h-[700px] rounded-full animate-smoke" style={{ background: 'radial-gradient(circle, rgba(200,180,170,0.2) 0%, transparent 70%)', animationDelay: '3s', willChange: 'transform, opacity' }}></div>
        <div className="absolute -bottom-40 right-1/4 w-[900px] h-[900px] rounded-full animate-smoke" style={{ background: 'radial-gradient(circle, rgba(255,100,50,0.15) 0%, transparent 70%)', animationDelay: '6s', willChange: 'transform, opacity' }}></div>
      </div>

      <div className="relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-7xl md:text-9xl font-bold tracking-tight mb-4 text-gradient-lava drop-shadow-[0_0_20px_rgba(230,57,0,0.3)] text-flicker">
            Stop BBQ
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6"
        >
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-spark-400 to-transparent opacity-50"></div>
          
          <p className="text-xl md:text-2xl text-charcoal-200 font-sans tracking-[0.2em] uppercase font-light">
            Elegancia y Fuego
          </p>
          
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-spark-400 to-transparent opacity-50"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] tracking-widest text-spark-400 uppercase font-bold opacity-70">Descubre el Fuego</span>
          <div className="w-[1px] h-16 bg-charcoal-800 relative overflow-hidden">
            <motion.div 
              animate={{ y: [-32, 64] }} 
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-transparent via-lava-500 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
