import { motion } from 'motion/react';
import { Flame, Clock, ChefHat } from 'lucide-react';
import { Embers } from './Embers';

import { LazyImage } from './LazyImage';

const features = [
  {
    icon: <Clock size={32} className="text-lava-500" />,
    title: "12 Horas de Ahumado",
    desc: "El tiempo es nuestro ingrediente secreto. Ahumamos a baja temperatura (Low & Slow) para lograr esa textura que se deshace en la boca."
  },
  {
    icon: <Flame size={32} className="text-spark-400" />,
    title: "Leña Seleccionada",
    desc: "Utilizamos maderas especiales para impartir ese característico anillo de humo y un sabor auténtico e inconfundible."
  },
  {
    icon: <ChefHat size={32} className="text-lava-600" />,
    title: "Rub de la Casa",
    desc: "Nuestra mezcla de especias es una receta guardada celosamente, diseñada para crear una costra crujiente perfecta."
  }
];

export function About() {
  return (
    <section className="relative py-24 px-6 md:px-12 z-10 max-w-7xl mx-auto min-h-screen flex items-center">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-white mb-6">
            La Tradición del <span className="text-gradient-lava text-flicker">Fuego</span>
          </h2>
          <div className="w-12 h-[2px] bg-lava-500 mb-8"></div>
          <p className="font-sans text-gray-400 text-lg leading-relaxed mb-10">
            En Stop BBQ, no solo cocinamos carne; honramos la tradición del auténtico asado. Cada corte es tratado con el mayor de los respetos, permitiendo que el tiempo, la leña y nuestra receta secreta hagan su magia.
          </p>
          
          <div className="space-y-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex items-start gap-6 group"
              >
                <div className="p-4 bg-charcoal-800 rounded-2xl border border-brown-800 group-hover:border-lava-500 transition-colors duration-500 shadow-lg">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-serif text-gray-200 mb-2 group-hover:text-lava-400 transition-colors duration-300">{feature.title}</h3>
                  <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden border border-brown-800 group shadow-2xl"
        >
          <LazyImage 
            src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Preparando carne" 
            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
          />
          <Embers count={15} className="opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden pointer-events-none border-t border-transparent group-hover:border-lava-500/20 transition-all duration-700">
             <div className="absolute -bottom-20 left-0 w-full h-[300px] bg-charcoal-700/40 rounded-full blur-[80px] animate-smoke"></div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/40 to-transparent mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent opacity-90"></div>
          
          <div className="absolute bottom-8 left-8 right-8">
            <div className="p-6 backdrop-blur-md bg-charcoal-900/60 border border-brown-800/50 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1/2 h-[1px] bg-gradient-to-r from-lava-500 to-transparent"></div>
              <p className="font-serif text-xl md:text-2xl italic text-gray-200">
                "El secreto no está en la salsa, está en la paciencia."
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
