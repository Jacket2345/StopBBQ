import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareQuote, X } from 'lucide-react';
import { Embers } from './Embers';

interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: string;
}

const initialReviews: Review[] = [
  {
    id: '1',
    author: 'Carlos G.',
    rating: 5,
    content: 'La mejor experiencia de asado que he tenido. La carne literalmente se deshace en la boca, y el toque de humo de leña es insuperable. ¡Volveré pronto!',
    date: 'Hace 2 días'
  },
  {
    id: '2',
    author: 'Mariana P.',
    rating: 5,
    content: 'El ambiente es increíble y el aroma al entrar te abre el apetito inmediatamente. El brisket está fuera de este mundo. Excelente servicio.',
    date: 'Hace 1 semana'
  },
  {
    id: '3',
    author: 'Roberto F.',
    rating: 4,
    content: 'Muy buenas costillas, sabor auténtico. Se nota la pasión en cada corte que sirven. La selección de vinos también acompañó perfecto.',
    date: 'Hace 2 semanas'
  }
];

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', rating: 5, content: '' });

  useEffect(() => {
    const saved = localStorage.getItem('restaurant_reviews');
    if (saved) {
      setReviews(JSON.parse(saved));
    } else {
      setReviews(initialReviews);
      localStorage.setItem('restaurant_reviews', JSON.stringify(initialReviews));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author || !newReview.content) return;

    const review: Review = {
      id: Date.now().toString(),
      author: newReview.author,
      rating: newReview.rating,
      content: newReview.content,
      date: 'Justo ahora'
    };

    const updatedReviews = [review, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('restaurant_reviews', JSON.stringify(updatedReviews));
    setIsModalOpen(false);
    setNewReview({ author: '', rating: 5, content: '' });
  };

  return (
    <section id="reviews" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Humo de fondo */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-lava-600/10 rounded-full blur-[100px] animate-smoke pointer-events-none" style={{ animationDuration: '15s' }}></div>
      <div className="absolute bottom-1/4 -left-32 w-[500px] h-[500px] bg-charcoal-700/30 rounded-full blur-[120px] animate-smoke pointer-events-none" style={{ animationDuration: '10s', animationDelay: '3s' }}></div>

      <div className="relative z-10 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <MessageSquareQuote size={40} className="text-lava-500 mb-4 opacity-80" />
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-white mb-4 relative inline-block">
            Voces del <span className="text-gradient-lava text-flicker">Fuego</span>
          </h2>
          <div className="w-16 h-[2px] bg-lava-500 mb-6"></div>
          <p className="text-gray-400 font-sans max-w-2xl mx-auto text-lg">
            Lo que nuestros comensales cuentan después de experimentar el verdadero sabor al rescoldo.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10 mb-16">
        <AnimatePresence>
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="card-elegant p-8 rounded-3xl group relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-lava-500/10 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              
              <div className="flex mb-4 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    className={i < review.rating ? "text-spark-400 fill-spark-400" : "text-charcoal-600"} 
                  />
                ))}
              </div>
              
              <p className="text-gray-300 font-sans italic mb-6 leading-relaxed relative z-10">
                "{review.content}"
              </p>
              
              <div className="mt-auto border-t border-brown-800/50 pt-4 flex justify-between items-center relative z-10">
                <span className="font-serif font-semibold text-white">{review.author}</span>
                <span className="text-sm text-gray-500 font-sans">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="text-center relative z-10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsModalOpen(true)}
          className="bg-lava-gradient px-8 py-4 rounded-full font-sans font-semibold text-white uppercase tracking-wider relative overflow-hidden group shadow-[0_0_20px_rgba(230,57,0,0.3)] hover:shadow-[0_0_30px_rgba(255,69,0,0.5)] transition-shadow duration-300 border border-lava-500/30"
        >
          <span className="relative z-10 flex items-center gap-2">
            Deja tu Testimonio
            <Embers count={5} className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </span>
        </motion.button>
      </div>

      {/* Modal para nueva reseña */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            {/* Overlay con blur y oscurecimiento */}
            <div 
              className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-sm cursor-pointer"
              onClick={() => setIsModalOpen(false)}
            ></div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-lg bg-charcoal-800 border border-brown-800 rounded-3xl p-8 relative z-10 shadow-2xl overflow-hidden"
            >
              {/* Efecto de humo dentro del modal */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-lava-500/10 rounded-full blur-[60px] animate-smoke pointer-events-none"></div>

              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <h3 className="text-3xl font-serif font-semibold text-white mb-6">Tu Experiencia</h3>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                  <label className="block text-gray-400 text-sm mb-2 font-sans">Puntuación</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="transition-transform hover:scale-110 focus:outline-none"
                      >
                        <Star 
                          size={28} 
                          className={star <= newReview.rating ? "text-spark-400 fill-spark-400" : "text-charcoal-600"} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="author" className="block text-gray-400 text-sm mb-2 font-sans">Tu Nombre</label>
                  <input
                    type="text"
                    id="author"
                    required
                    value={newReview.author}
                    onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                    className="w-full bg-charcoal-900/50 border border-brown-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-lava-500 transition-colors placeholder:text-gray-600 focus:ring-1 focus:ring-lava-500 font-sans"
                    placeholder="Ej. Martín Soler"
                  />
                </div>

                <div>
                  <label htmlFor="content" className="block text-gray-400 text-sm mb-2 font-sans">Reseña</label>
                  <textarea
                    id="content"
                    required
                    rows={4}
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    className="w-full bg-charcoal-900/50 border border-brown-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-lava-500 transition-colors placeholder:text-gray-600 focus:ring-1 focus:ring-lava-500 font-sans resize-none"
                    placeholder="Cuéntanos qué te pareció..."
                  />
                </div>

                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-lava-500 hover:bg-lava-600 text-white font-sans font-semibold py-4 rounded-xl transition-colors shadow-[0_4px_20px_rgba(230,57,0,0.3)]"
                  >
                    Publicar Reseña
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
