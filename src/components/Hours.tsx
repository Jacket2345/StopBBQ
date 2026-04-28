import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

const schedule = [
  { day: 'Lunes', hours: '12:00 PM – 11:30 PM' },
  { day: 'Martes', hours: '12:00 PM – 11:30 PM' },
  { day: 'Miércoles', hours: '12:00 PM – 11:30 PM' },
  { day: 'Jueves', hours: '12:00 PM – 10:30 PM' },
  { day: 'Viernes', hours: '12:00 PM – 11:30 PM', note: 'El horario podría cambiar en días festivos (ej. Día del Trabajo)' },
  { day: 'Sábado', hours: '12:00 PM – 11:30 PM' },
  { day: 'Domingo', hours: '12:00 PM – 11:30 PM' },
];

export function Hours() {
  return (
    <section className="relative py-24 px-6 md:px-12 z-10 max-w-4xl mx-auto min-h-[80vh] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 space-y-4"
      >
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-charcoal-800 border border-brown-800 mb-4 text-lava-500">
          <Clock size={32} />
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-white">
          Horarios de <span className="text-gradient-lava text-flicker">Atención</span>
        </h2>
        <div className="w-12 h-[2px] bg-lava-500 mx-auto"></div>
      </motion.div>

      <div className="card-elegant rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Subtle glow inside the card */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #E63900 0%, transparent 70%)' }}></div>
        
        <div className="relative z-10 flex flex-col gap-4">
          {schedule.map((item, index) => (
            <motion.div 
              key={item.day}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-brown-900/50 last:border-0 group"
            >
              <div className="flex items-center gap-4 mb-2 sm:mb-0">
                <span className="w-2 h-2 rounded-full bg-charcoal-700 group-hover:bg-lava-500 transition-colors duration-300"></span>
                <span className="font-serif text-xl text-gray-200 group-hover:text-white transition-colors duration-300">{item.day}</span>
              </div>
              <div className="text-left sm:text-right">
                <span className="font-sans font-medium text-lava-400 tracking-wide text-lg">{item.hours}</span>
                {item.note && (
                  <p className="text-xs text-gray-500 mt-1 max-w-xs">{item.note}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
