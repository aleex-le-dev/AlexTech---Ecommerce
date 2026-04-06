import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';

const Wishlist = ({ wishlist, addToCart, wishlist: fullWishlist, addToWishlist }) => {
  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50/50 flex items-center justify-center pt-20">
        <SEO title="Ma Wishlist" description="Votre liste de souhaits est vide. Découvrez nos produits technologiques haut de gamme." />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full px-8 py-16 bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 text-center border border-gray-100"
        >
          <div className="relative inline-block mb-8">
            <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center text-red-500">
              <Heart size={48} />
            </div>
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-2 -right-2 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center border-4 border-white"
            >
              <Sparkles size={14} />
            </motion.div>
          </div>
          
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4">Wishlist <span className="text-red-500">Vide</span></h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-10 leading-relaxed px-4">
            Vous n'avez pas encore ajouté de coups de cœur. Explorez notre catalogue pour trouver l'exceptionnel.
          </p>
          
          <Link
            to="/shop"
            className="group flex items-center justify-center w-full bg-black text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-500 transition-all shadow-xl shadow-gray-200"
          >
            Découvrir la boutique
            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pt-24 pb-20">
      <SEO title={`Ma Wishlist (${wishlist.length})`} description="Retrouvez tous vos produits favoris AlexTech au même endroit." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="inline-flex items-center space-x-2 text-red-500 font-black uppercase tracking-widest text-[10px] mb-4">
              <Heart size={12} fill="currentColor" />
              <span>Ma Collection Privée</span>
            </span>
            <h1 className="text-5xl font-black text-gray-900 tracking-tighter uppercase">Mes <span className="text-red-500">Coups de Coeur</span></h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center bg-white px-6 py-4 rounded-2xl border border-gray-100 shadow-sm"
          >
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Articles :</span>
            <span className="ml-3 text-lg font-black text-gray-900">{wishlist.length}</span>
          </motion.div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {wishlist.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="relative group">
                  <ProductCard 
                    product={product} 
                    addToCart={addToCart} 
                    wishlist={fullWishlist} 
                    addToWishlist={addToWishlist} 
                  />
                  <button 
                    onClick={() => addToWishlist(product)}
                    className="absolute top-4 right-4 z-20 p-2.5 bg-white text-red-500 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                    title="Retirer de la wishlist"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Upsell / CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-10 bg-black rounded-[3rem] text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Prêt à passer à l'étape <span className="text-red-500">Suivante ?</span></h3>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-8 leading-relaxed px-4">
              Ne laissez pas vos rêves s'envoler. Équipez-vous du meilleur de la technologie dès aujourd'hui.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/cart" className="w-full sm:w-auto px-10 py-5 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-500 hover:text-white transition-all shadow-xl">
                Mon Panier
              </Link>
              <Link to="/shop" className="w-full sm:w-auto px-10 py-5 bg-white/10 text-white border border-white/20 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
                Continuer mes achats
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
export default Wishlist;