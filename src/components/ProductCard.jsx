import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductCard = ({ product, addToCart, addToWishlist, isInWishlist = false, viewMode = 'grid' }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    addToWishlist(product);
  };

  if (viewMode === 'list') {
    return (
      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
      >
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
            <Link to={`/product/${product.id}`} className="block relative overflow-hidden rounded-xl aspect-square">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
              {product.discount && (
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg">
                  -{product.discount}%
                </div>
              )}
            </Link>
          </div>
          <div className="md:w-2/3 flex flex-col justify-between py-2">
            <div>
              <div className="flex justify-between items-start mb-2">
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors uppercase tracking-tight">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center space-x-2 bg-gray-50 px-3 py-1 rounded-full text-sm font-medium text-gray-500">
                  {product.category}
                </div>
              </div>
              <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">{product.description}</p>
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-black">{product.price}€</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through font-medium">{product.originalPrice}€</span>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all duration-300 flex items-center justify-center transform active:scale-95 shadow-lg hover:shadow-blue-200"
              >
                <ShoppingBag size={20} className="mr-3" />
                Ajouter au panier
              </button>
              <button 
                onClick={handleWishlistClick}
                className={`p-4 rounded-xl border-2 transition-all duration-300 transform active:scale-95 ${
                  isInWishlist 
                    ? 'border-red-500 bg-red-50 text-red-500 shadow-inner' 
                    : 'border-gray-100 bg-gray-50 hover:border-red-200 hover:text-red-500 hover:bg-red-50'
                }`}
              >
                <Heart size={22} className={isInWishlist ? 'fill-current' : ''} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl overflow-hidden group border border-gray-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-[4/5]">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.discount && (
            <div className="bg-red-600 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg">
              -{product.discount}%
            </div>
          )}
          {product.isNew && (
            <div className="bg-blue-600 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg uppercase tracking-wider">
              Nouveau
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 transform translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={handleWishlistClick}
            className={`p-3 rounded-full shadow-xl backdrop-blur-md transition-all duration-300 ${
              isInWishlist 
                ? 'bg-red-500 text-white' 
                : 'bg-white/80 hover:bg-white text-gray-900 border border-white'
            }`}
          >
            <Heart size={20} className={isInWishlist ? 'fill-current' : ''} />
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="p-3 rounded-full bg-white/80 hover:bg-white text-gray-900 shadow-xl backdrop-blur-md border border-white transition-all duration-300"
          >
            <Eye size={20} />
          </Link>
        </div>

        {/* Add to Cart Overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute bottom-6 left-6 right-6"
            >
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all duration-300 flex items-center justify-center shadow-2xl transform active:scale-95"
              >
                <ShoppingBag size={20} className="mr-3" />
                Ajouter au panier
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
              {product.name}
            </h3>
          </Link>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{product.category}</span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-2xl font-bold text-gray-900">{product.price}€</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through font-medium">{product.originalPrice}€</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;