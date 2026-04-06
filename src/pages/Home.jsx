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

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://cystem.fr/wp-content/uploads/2022/06/maison-domotique-nuit.jpg"
            alt="Intérieur moderne avec domotique"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            AlexTech
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light"
          >
            Découvrez notre sélection de produits connectés innovants pour une vie plus intelligente
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link
              to="/shop"
              className="inline-flex items-center bg-white text-black px-8 py-4 text-lg font-medium hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Découvrir la collection
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </motion.div>
        </div>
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