import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

const menuData = [
  {
    category: "Ahumados",
    items: [
      { name: "Brisket Prime", desc: "Ahumado lentamente por 12 horas con leña de roble.", price: "$850" },
      { name: "Costillas St. Louis", desc: "Bañadas en nuestra salsa BBQ secreta de la casa.", price: "$750" },
      { name: "Pulled Pork Sandwich", desc: "Cerdo desmenuzado, ensalada coleslaw, pan brioche toast.", price: "$450" }
    ]
  },
  {
    category: "Acompañantes",
    items: [
      { name: "Mac & Cheese BBQ", desc: "Pasta en crema de quesos fundidos con toque de ceniza.", price: "$250" },
      { name: "Papas Rústicas", desc: "Condimentadas con nuestro rub especial Stop BBQ.", price: "$180" },
      { name: "Ensalada Coleslaw", desc: "Clásica y refrescante con mayo-mostaza.", price: "$150" }
    ]
  },
  {
    category: "Bebidas",
    items: [
      { name: "Cerveza Artesanal", desc: "IPA o Amber ale, ideal para maridar carnes.", price: "$220" },
      { name: "Limonada de Carbón", desc: "Nuestra creación cítrica y oscura refrescante.", price: "$160" },
      { name: "Refrescos y Soda", desc: "Variedad de opciones clásicas.", price: "$80" }
    ]
  }
];

const Coal = ({ delay = 0, xInitial = 0, isRight = false }) => (
  <motion.div
    initial={{ x: xInitial, rotate: isRight ? 90 : -90, y: 20, opacity: 0 }}
    whileInView={{ 
      x: [xInitial, isRight ? -10 : 10, isRight ? 25 : -25], 
      y: [20, 0, 15],
      rotate: [isRight ? 90 : -90, isRight ? 10 : -10, isRight ? 20 : -20], 
      opacity: [0, 1, 1] 
    }}
    transition={{ times: [0, 0.5, 1], duration: 0.9, ease: "easeOut", delay }}
    viewport={{ once: true, margin: "-100px" }}
    className="absolute z-10"
    style={{ willChange: "transform" }}
  >
    <div className="relative w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_20px_rgba(230,57,0,0.6)]">
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id="coalGlow" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2A1B12" />
            <stop offset="40%" stopColor="#12100E" />
            <stop offset="100%" stopColor="#050505" />
          </radialGradient>
          <radialGradient id="lavaCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#E63900" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#E63900" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lavaCrack" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF200" stopOpacity="1" />
            <stop offset="50%" stopColor="#FF4500" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E63900" stopOpacity="0" />
          </radialGradient>
          <filter id="rocky" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.5 0" in="noise" result="coloredNoise" />
            <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture" />
            <feBlend mode="multiply" in="texture" in2="SourceGraphic" />
          </filter>
        </defs>
        
        {/* Shadow base */}
        <path d="M 15 20 C 30 5, 70 8, 85 20 C 95 30, 98 60, 85 80 C 70 95, 30 92, 15 80 C 5 70, 2 30, 15 20 Z" fill="#000" filter="url(#rocky) blur(2px)" transform={isRight ? 'scale(-1, 1) translate(-100, 0)' : ''} />
        
        {/* Main coal body */}
        <path d="M 20 25 C 35 15, 65 18, 80 25 C 90 40, 92 65, 80 75 C 65 85, 35 82, 20 75 C 10 65, 8 40, 20 25 Z" fill="url(#coalGlow)" filter="url(#rocky)" transform={isRight ? 'scale(-1, 1) translate(-100, 0)' : ''} />
        
        {/* Lava Cracks */}
        <path d="M 25 40 L 40 45 L 55 35 L 75 45" stroke="url(#lavaCrack)" strokeWidth="2.5" fill="none" style={{ filter: 'drop-shadow(0px 0px 5px #FF4500)' }} transform={isRight ? 'scale(-1, 1) translate(-100, 0)' : ''} />
        <path d="M 30 65 L 45 55 L 60 70 L 80 60" stroke="#FF4500" strokeWidth="2" fill="none" style={{ filter: 'drop-shadow(0px 0px 4px #FFD700)' }} transform={isRight ? 'scale(-1, 1) translate(-100, 0)' : ''} />
        <path d="M 45 55 L 50 40" stroke="url(#lavaCrack)" strokeWidth="2" fill="none" style={{ filter: 'drop-shadow(0px 0px 5px #FF4500)' }} transform={isRight ? 'scale(-1, 1) translate(-100, 0)' : ''} />
        
        {/* Inner glow over everything */}
        <motion.circle 
          cx="50" cy="50" r="30" 
          fill="url(#lavaCore)" 
          style={{ mixBlendMode: 'screen' }} 
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      </svg>
    </div>
  </motion.div>
);

export function Menu() {
  return (
    <section className="relative py-24 px-6 md:px-12 z-10 max-w-6xl mx-auto min-h-screen">
      
      {/* Coal Collision Intro */}
      <div className="flex flex-col items-center justify-center min-h-[40vh] mb-32 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 z-[-1]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-charcoal-700/50 rounded-full blur-[100px] animate-smoke"></div>
        </div>
        <div className="relative w-full max-w-xs h-40 flex items-center justify-center mb-16">
          {/* Left Coal */}
          <Coal xInitial={-200} />
          
          {/* Right Coal */}
          <Coal xInitial={200} isRight />

          {/* Flash Effect on Collision */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: [0, 3, 5], opacity: [0, 1, 0] }}
            transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="absolute z-0 w-32 h-32 rounded-full mix-blend-screen"
            style={{ backgroundImage: 'radial-gradient(circle, #ffffff 0%, #FFD700 40%, transparent 70%)', willChange: 'transform, opacity' }}
          />

          {/* Sparks emitting from collision */}
          {Array.from({ length: 40 }).map((_, i) => {
            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 300;
            const xVal = Math.cos(angle) * distance;
            const yVal = -Math.abs(Math.sin(angle) * distance * 1.5) - 50; 
            
            const isBright = Math.random() > 0.4;
            const bgColor = isBright ? '#FFFCE0' : '#FFD700';
            const shadowColor = isBright ? '#FFa500' : '#E63900';
            const size = 1.5 + Math.random() * 2;
            
            const angleDeg = Math.atan2(yVal, xVal) * (180 / Math.PI) + 90;

            return (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                whileInView={{
                  x: xVal,
                  y: yVal,
                  scale: [0, 1, 0.5, 0],
                  opacity: [0, 1, 0.8, 0],
                }}
                transition={{ 
                  delay: 0.5, 
                  duration: 0.6 + Math.random() * 0.8, 
                  ease: "easeOut" 
                }}
                viewport={{ once: true, margin: "-100px" }}
                className="absolute z-20 rounded-full"
                style={{ 
                  width: size, 
                  height: size * (4 + Math.random() * 6),
                  backgroundColor: bgColor,
                  boxShadow: `0 0 ${size * 4}px ${size * 1.5}px ${shadowColor}`,
                  rotate: angleDeg,
                  willChange: 'transform, opacity'
                }}
              />
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white italic mb-6">
            El arte de la <span className="text-gradient-lava font-bold text-flicker not-italic">carne</span> sobre el fuego.
          </h3>
          <p className="text-gray-400 font-sans tracking-[0.2em] uppercase text-sm md:text-base max-w-lg mx-auto">
            12 horas de ahumado, paciencia y nuestra receta secreta.
          </p>
        </motion.div>
      </div>

      {/* Actual Menu Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 relative">
        {/* Ambient background glow for menu */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full z-0 opacity-50 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(28,26,24,0.8) 0%, transparent 70%)' }}></div>

        {menuData.map((section, sectionIdx) => (
          <motion.div
            key={section.category}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: sectionIdx * 0.2 }}
            className="flex flex-col gap-8 relative z-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <Flame className="text-lava-500" size={28} />
              <h4 className="text-3xl font-serif text-white tracking-wide border-b border-brown-800 pb-3 flex-1">
                {section.category}
              </h4>
            </div>

            <div className="flex flex-col gap-10">
              {section.items.map((item, itemIdx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + (itemIdx * 0.1) }}
                  className="group relative"
                >
                  <div className="flex justify-between items-baseline mb-3">
                    <h5 className="font-sans text-xl font-medium text-gray-200 group-hover:text-lava-400 transition-colors duration-300">
                      {item.name}
                    </h5>
                    <div className="flex-1 mx-4 border-b-2 border-dotted border-charcoal-700 relative top-[-8px]"></div>
                    <span className="font-serif text-2xl text-spark-400 font-semibold">{item.price}</span>
                  </div>
                  <p className="text-base text-gray-500 leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
