import { motion } from 'motion/react';
import { ShieldCheck, Flame, Gauge } from 'lucide-react';
import { Embers } from './Embers';
import { LazyImage } from './LazyImage';

export function Grills() {
  return (
    <section className="relative py-24 px-6 md:px-12 z-10 max-w-7xl mx-auto flex items-center">
      <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
        
        {/* Grills Image */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-brown-800 shadow-2xl order-2 lg:order-1 group"
        >
          <LazyImage 
            src="https://images.unsplash.com/photo-1585238342024-78d387f4a707?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Parrillas de Alta Calidad" 
            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
          />
          <Embers count={25} className="opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <div className="absolute inset-0 bg-charcoal-900/40 mix-blend-multiply transition-colors duration-500 group-hover:bg-charcoal-900/20"></div>
          
          <div className="absolute inset-x-0 bottom-0 h-2/3 overflow-hidden pointer-events-none opacity-40">
             <div className="absolute -bottom-20 left-1/4 w-[200%] h-[300px] bg-charcoal-600/20 rounded-full blur-[60px] animate-smoke"></div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-tr from-charcoal-900 via-transparent to-transparent opacity-90"></div>
          
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <h3 className="font-serif text-3xl mb-2 text-lava-400">Ingeniería Térmica</h3>
            <p className="font-sans text-sm text-gray-300">Construidas para mantener temperaturas exactas durante horas de ahumado ininterrumpido.</p>
          </div>
        </motion.div>

        {/* Grills Detail */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <div className="space-y-4 mb-10 relative">
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-white relative inline-block">
              Nuestras <span className="text-gradient-lava text-flicker">Parrillas</span>
              <div className="absolute -bottom-8 left-0 w-full h-16 pointer-events-none opacity-30 select-none overflow-visible">
                <div className="absolute bottom-0 left-1/4 w-1/2 h-[40px] bg-charcoal-400/40 rounded-full blur-[15px] animate-smoke" style={{ animationDuration: '6s', animationDelay: '0s' }}></div>
                <div className="absolute bottom-0 left-1/3 w-1/3 h-[50px] bg-gray-400/30 rounded-full blur-[12px] animate-smoke" style={{ animationDuration: '8s', animationDelay: '2s' }}></div>
              </div>
            </h2>
            <div className="w-12 h-[2px] bg-lava-500 relative z-10"></div>
          </div>
          
          <p className="font-sans text-gray-400 text-lg leading-relaxed mb-10">
            En Stop BBQ el corazón de nuestra cocina no es un secreto, es una obra de ingeniería. Utilizamos equipos de grado industrial tipo "offset smokers" con acero pesado, diseñados para un flujo de aire perfecto y retención máxima de calor.
          </p>

          <div className="grid gap-6">
            <div className="flex items-start gap-4 group cursor-default">
               <div className="p-3 bg-charcoal-800 rounded-lg border border-brown-800 text-lava-500 shadow-lg group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(230,57,0,0.5)] group-hover:border-lava-500 transition-all duration-300">
                 <ShieldCheck size={24} className="group-hover:animate-pulse" />
               </div>
               <div>
                 <h4 className="font-serif text-xl text-gray-200 group-hover:text-lava-400 transition-colors duration-300">Acero de Grado Industrial</h4>
                 <p className="text-sm text-gray-500 mt-1">Aisla el clima externo garantizando un asado continuo sin fluctuaciones térmicas que afecten la carne.</p>
               </div>
            </div>
            
            <div className="flex items-start gap-4 group cursor-default">
               <div className="p-3 bg-charcoal-800 rounded-lg border border-brown-800 text-spark-400 shadow-lg group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(255,215,0,0.5)] group-hover:border-spark-400 transition-all duration-300">
                 <Gauge size={24} className="group-hover:animate-pulse" />
               </div>
               <div>
                 <h4 className="font-serif text-xl text-gray-200 group-hover:text-spark-300 transition-colors duration-300">Control de Precisión</h4>
                 <p className="text-sm text-gray-500 mt-1">Termómetros calibrados al milímetro para gestionar y mantener el entorno de cocción "Low & Slow".</p>
               </div>
            </div>

            <div className="flex items-start gap-4 group cursor-default">
               <div className="p-3 bg-charcoal-800 rounded-lg border border-brown-800 text-lava-600 shadow-lg group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(230,57,0,0.5)] group-hover:border-lava-600 transition-all duration-300">
                 <Flame size={24} className="group-hover:animate-pulse" />
               </div>
               <div>
                 <h4 className="font-serif text-xl text-gray-200 group-hover:text-lava-500 transition-colors duration-300">Flujo de Humo Perfecto</h4>
                 <p className="text-sm text-gray-500 mt-1">Cámaras de combustión independientes que bañan la carne con humo limpio y continuo, evitando el amargor.</p>
               </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
