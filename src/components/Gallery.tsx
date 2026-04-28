import { motion } from 'motion/react';
import { Embers } from './Embers';

import { LazyImage } from './LazyImage';

const images = [
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "BBQ Grill" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Costillas Ahumadas" },
  { src: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Fuego y Carbón" }
];

export function Gallery() {
  return (
    <section className="relative py-24 px-6 md:px-12 z-10 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 space-y-4"
      >
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-white">
          Nuestra <span className="text-gradient-lava">Experiencia</span>
        </h2>
        <div className="w-12 h-[2px] bg-lava-500 mx-auto"></div>
        <p className="text-gray-400 max-w-2xl mx-auto font-sans">
          Un vistazo a lo que te espera. Sabor, humo y momentos inolvidables creados con paciencia.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className={`relative rounded-2xl overflow-hidden group border border-brown-800 shadow-xl ${idx === 1 ? 'md:-translate-y-8' : ''}`}
          >
            <div className="aspect-[4/5] relative bg-charcoal-800">
              <LazyImage 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
              />
              <Embers count={10} className="opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="absolute inset-0 bg-charcoal-900/30 group-hover:bg-transparent transition-colors duration-500"></div>
              
              {/* Corner accent */}
              <div className="absolute bottom-4 right-4 w-8 h-8 flex justify-end items-end pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-full h-[1px] bg-lava-500 absolute bottom-0 right-0"></div>
                <div className="w-[1px] h-full bg-lava-500 absolute bottom-0 right-0"></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
