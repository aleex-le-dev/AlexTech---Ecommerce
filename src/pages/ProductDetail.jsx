import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star, ChevronLeft, ChevronRight, Check, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';

const ProductDetail = ({ addToCart, addToWishlist, wishlist }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
    if (foundProduct) {
      setSelectedSize(foundProduct.sizes[0] || '');
      setSelectedColor(foundProduct.colors[0] || '');
      setSelectedImage(0);
      
      // Produits similaires
      const related = products
        .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
        .slice(0, 4);
      setRelatedProducts(related);
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full mb-4"></div>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Chargement du produit...</p>
        </div>
      </div>
    );
  }

  const isInWishlist = (wishlist || []).some(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <SEO 
        title={product.name} 
        description={product.description}
        image={product.images[0]}
        url={`https://alextech.fr/product/${product.id}`}
        type="product"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        {/* Breadcrumbs */}
        <nav className="flex mb-8 text-sm font-bold uppercase tracking-widest items-center space-x-2 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="text-gray-400 hover:text-black transition-colors">Accueil</Link>
          <span className="text-gray-300">/</span>
          <Link to="/shop" className="text-gray-400 hover:text-black transition-colors">Boutique</Link>
          <span className="text-gray-300">/</span>
          <span className="text-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-gray-50 group shadow-2xl shadow-gray-200/50">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              {product.discount && (
                <div className="absolute top-8 left-8 bg-red-600 text-white px-4 py-2 text-sm font-black rounded-full shadow-xl">
                  -{product.discount}%
                </div>
              )}
              
              <button 
                onClick={() => addToWishlist(product)}
                className={`absolute top-8 right-8 p-4 rounded-full shadow-2xl backdrop-blur-md transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                  isInWishlist 
                    ? 'bg-red-500 text-white' 
                    : 'bg-white/80 hover:bg-white text-gray-900 border border-white'
                }`}
              >
                <Heart size={24} className={isInWishlist ? 'fill-current' : ''} />
              </button>

              {product.images.length > 1 && (
                <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                  <button
                    onClick={prevImage}
                    className="pointer-events-auto p-3 bg-white/80 hover:bg-white text-gray-900 rounded-full shadow-xl backdrop-blur-md transition-all"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="pointer-events-auto p-3 bg-white/80 hover:bg-white text-gray-900 rounded-full shadow-xl backdrop-blur-md transition-all"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative min-w-[100px] aspect-square rounded-2xl overflow-hidden border-4 transition-all duration-300 ${
                      selectedImage === index ? 'border-blue-600 scale-105 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Info */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="flex items-center space-x-2 text-blue-600 font-black uppercase tracking-widest text-xs mb-4">
                <span>{product.category}</span>
                <span>•</span>
                {product.inStock ? (
                  <span className="text-green-600">En Stock</span>
                ) : (
                  <span className="text-red-600">Rupture</span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tighter leading-tight uppercase">
                {product.name}
              </h1>
              
              <div className="flex items-end space-x-4 mb-8">
                <span className="text-4xl font-black text-black">{product.price}€</span>
                {product.originalPrice && (
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xl text-gray-400 line-through font-bold">{product.originalPrice}€</span>
                    <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded text-xs font-black uppercase">
                      OFFRE SPÉCIALE
                    </span>
                  </div>
                )}
              </div>

              <p className="text-gray-600 text-lg leading-relaxed font-medium">
                {product.description}
              </p>
            </div>

            {/* Config & Options */}
            <div className="space-y-8">
              {/* Features List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={14} strokeWidth={4} />
                    </div>
                    <span className="text-sm font-bold text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Quantité & Ajout */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <div className="flex items-center bg-gray-50 p-1 rounded-2xl border border-gray-100">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:text-blue-600 transition-colors font-bold text-xl"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-black text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center hover:text-blue-600 transition-colors font-bold text-xl"
                  >
                    +
                  </button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 flex items-center justify-center space-x-3 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 transform active:scale-95 shadow-xl ${
                    product.inStock
                      ? 'bg-black text-white hover:bg-blue-600 shadow-gray-200'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag size={20} />
                  <span>{product.inStock ? 'Ajouter au Panier' : 'Indisponible'}</span>
                </button>
              </div>
            </div>

            {/* Infoboxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 bg-gray-50 text-gray-900 rounded-full flex items-center justify-center">
                  <Truck size={20} />
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Livraison</h4>
                <p className="text-xs font-bold text-gray-900">48-72h Gratuite</p>
              </div>
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 bg-gray-50 text-gray-900 rounded-full flex items-center justify-center">
                  <RefreshCcw size={20} />
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Retours</h4>
                <p className="text-xs font-bold text-gray-900">Sous 14 jours</p>
              </div>
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 bg-gray-50 text-gray-900 rounded-full flex items-center justify-center">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Garantie</h4>
                <p className="text-xs font-bold text-gray-900">2 ans AlexTech</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-40">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">Vous aimerez aussi</h2>
                <div className="h-1.5 w-20 bg-blue-600 mt-2 rounded-full"></div>
              </div>
              <Link to="/shop" className="text-gray-400 font-bold hover:text-black transition-colors flex items-center uppercase tracking-widest text-xs">
                Voir tout <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  addToCart={addToCart}
                  addToWishlist={addToWishlist}
                  isInWishlist={wishlist.some(item => item.id === p.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;