import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { products, categories } from '../data/products';
import SEO from '../components/SEO';

const Home = () => {
  const featuredProducts = products.slice(0, 4);
  const discountedProducts = products.filter(p => p.discount > 0).slice(0, 3);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    },
    viewport: { once: true }
  };

  return (
    <div className="min-h-screen">
      <SEO 
        title="Accueil" 
        description="AlexTech - Votre spécialiste des produits connectés innovants. Découvrez notre collection de montres, enceintes et domotique."
        url="https://alextech.fr/"
      />

      {/* Hero Section Premium */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-black pt-20">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"></div>
          <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]"></div>
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 mb-8"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Nouvelle Collection 2026</span>
              </motion.div>

              <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-8">
                L'avenir <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-200">Connecté.</span>
              </h1>
              
              <p className="text-gray-400 text-lg md:text-xl font-bold uppercase tracking-tight mb-10 max-w-lg leading-relaxed">
                Repoussez les limites avec des technologies conçues pour l'excellence. Design épuré, performance sans compromis.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <Link
                  to="/shop"
                  className="group w-full sm:w-auto px-10 py-5 bg-white text-black text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-blue-600 hover:text-white transition-all duration-500 shadow-2xl shadow-gray-900/20 transform active:scale-95 flex items-center justify-center"
                >
                  Explorer la Boutique
                  <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/shop?category=montres"
                  className="group w-full sm:w-auto text-white/60 hover:text-white text-xs font-black uppercase tracking-widest transition-colors flex items-center justify-center"
                >
                  VOIR LES MONTRES
                  <div className="ml-3 w-8 h-px bg-white/20 group-hover:w-12 group-hover:bg-blue-500 transition-all"></div>
                </Link>
              </div>

              {/* Trust stats mini */}
              <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-white/5">
                <div>
                  <p className="text-2xl font-black text-white uppercase tracking-tighter">150k+</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Utilisateurs</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white uppercase tracking-tighter">4.9/5</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Avis Clients</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white uppercase tracking-tighter">24H</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Expédition</p>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Floating Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative hidden lg:block cursor-grab active:cursor-grabbing"
            >
              <motion.div
                animate={{ 
                  y: [0, -30, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="relative z-20 group"
              >
                <img
                  src={`${import.meta.env.BASE_URL}hero_smartwatch_premium_1775488741179.png`}
                  alt="Elite Smartwatch Premium"
                  className="w-full max-w-xl mx-auto drop-shadow-[0_35px_35px_rgba(37,99,235,0.15)] group-hover:drop-shadow-[0_35px_35px_rgba(37,99,235,0.3)] transition-all duration-1000"
                />
              </motion.div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 -right-4 p-6 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl z-30 shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black italic">AX</div>
                  <div>
                    <p className="text-[10px] font-black text-white uppercase tracking-widest">Matte Stealth</p>
                    <p className="text-[8px] font-bold text-gray-500 uppercase mt-0.5 tracking-[0.2em]">Edition Limitée</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[8px] font-black uppercase tracking-[0.5em] text-gray-500 vertical-text h-16 w-px bg-gradient-to-b from-blue-600 to-transparent"></span>
        </motion.div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            {...fadeInUp}
            className="text-4xl font-bold text-center mb-16 text-gray-900"
          >
            Nos Catégories
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {categories.map((category) => (
              <motion.div key={category.id} variants={fadeInUp}>
                <Link
                  to={`/shop?category=${category.id}`}
                  className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-500"
                >
                  <div className="relative h-[400px] overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform group-hover:translate-y-[-8px] transition-transform duration-300">
                      <h3 className="text-3xl font-bold mb-2">{category.name}</h3>
                      <div className="flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span>Explorer la sélection</span>
                        <ArrowRight size={16} className="ml-2" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Promotions Section */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            {...fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0"
          >
            <div>
              <h2 className="text-4xl font-bold text-gray-900">Promotions</h2>
              <p className="text-gray-600 mt-2">Profitez de nos meilleures offres sur une sélection exclusive</p>
            </div>
            <Link to="/shop" className="text-black font-semibold border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
              Tout voir
            </Link>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {discountedProducts.map((product) => (
              <motion.div key={product.id} variants={fadeInUp} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                    -{product.discount}%
                  </div>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <Link
                      to={`/product/${product.id}`}
                      className="bg-white text-black px-6 py-3 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      Voir les détails
                    </Link>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                  <div className="flex items-center space-x-3 mb-6">
                    <span className="text-2xl font-bold text-black">{product.price}€</span>
                    <span className="text-gray-400 line-through font-medium">{product.originalPrice}€</span>
                  </div>
                  <Link
                    to={`/product/${product.id}`}
                    className="flex justify-center items-center w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-black transition-colors"
                  >
                    Ajouter au panier
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full blur-[80px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2 
            {...fadeInUp}
            className="text-4xl font-bold mb-8"
          >
            L'Expérience AlexTech
          </motion.h2>
          <motion.div 
            {...fadeInUp}
            className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl group"
          >
            <div className="aspect-video bg-gray-800 flex items-center justify-center">
              <img 
                src="https://cystem.fr/wp-content/uploads/2022/06/maison-domotique-nuit.jpg" 
                alt="Miniature vidéo AlexTech" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
              />
              <button className="relative z-10 flex flex-col items-center space-y-4 group-hover:scale-110 transition-transform duration-300">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-black hover:bg-blue-600 hover:text-white transition-colors duration-300 shadow-xl">
                  <Play size={32} className="ml-1" fill="currentColor" />
                </div>
                <span className="font-bold tracking-widest uppercase text-sm">Découvrir l'univers</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Restez connecté</h2>
            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Inscrivez-vous à notre newsletter pour recevoir en avant-première nos dernières innovations et nos offres exclusives.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto bg-gray-50 p-2 rounded-2xl shadow-inner" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="votre@email.com"
                className="flex-1 px-6 py-4 bg-transparent focus:outline-none text-gray-900 font-medium"
              />
              <button 
                type="submit"
                className="bg-black text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all duration-300 transform active:scale-95"
              >
                S'abonner
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-4 italic">
              En vous inscrivant, vous acceptez notre politique de confidentialité. Désabonnement possible à tout moment.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;