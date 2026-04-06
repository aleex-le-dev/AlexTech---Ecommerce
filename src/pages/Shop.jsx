import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';

const Shop = ({ addToCart, addToWishlist, wishlist }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState('grid');
  const [priceRange, setPriceRange] = useState([0, 1000]);

  useEffect(() => {
    const category = searchParams.get('category');
    setSelectedCategory(category || '');
  }, [searchParams]);

  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'discount':
          const aHasDiscount = a.discount && a.discount > 0;
          const bHasDiscount = b.discount && b.discount > 0;
          if (aHasDiscount && !bHasDiscount) return -1;
          if (!aHasDiscount && bHasDiscount) return 1;
          if (aHasDiscount && bHasDiscount) {
            return b.discount - a.discount;
          }
          return 0;
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  }, [selectedCategory, sortBy, priceRange]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Boutique" 
        description="Découvrez notre sélection de produits connectés innovants. Filtrez par catégorie, prix et trouvez l'objet technologique idéal."
        url="https://alextech.fr/shop"
      />

      {/* Header Premium */}
      <div className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gray-50 -z-10 skew-y-2 origin-top-left"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center space-x-2 text-blue-600 font-bold tracking-widest uppercase text-xs mb-4">
              <Sparkles size={14} />
              <span>Collection Exclusive</span>
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tighter">
              La Boutique <span className="text-blue-600">AlexTech</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
              Explorez le futur dès aujourd'hui avec notre sélection pointue d'objets connectés et d'accessoires intelligents.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Filters Sidebar Premium */}
          <aside className="lg:w-1/4 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-8 flex items-center text-gray-900">
                <Filter size={20} className="mr-3 text-blue-600" />
                Affiner la sélection
              </h2>

              {/* Categories */}
              <div className="mb-10">
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Catégories</h3>
                <div className="flex flex-col space-y-2">
                  <button
                    onClick={() => handleCategoryChange('')}
                    className={`text-left px-4 py-3 rounded-xl transition-all duration-300 font-bold ${
                      selectedCategory === '' ? 'bg-black text-white shadow-xl scale-105' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Tout l'univers
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`text-left px-4 py-3 rounded-xl transition-all duration-300 font-bold ${
                        selectedCategory === category.id ? 'bg-black text-white shadow-xl scale-105' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-10">
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Budget</h3>
                <div className="px-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  <div className="flex justify-between mt-4 text-sm font-bold text-gray-900">
                    <span>{priceRange[0]}€</span>
                    <span className="bg-black text-white px-2 py-0.5 rounded-lg">max {priceRange[1]}€</span>
                  </div>
                </div>
              </div>

              {/* Sort */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Trier par</h3>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full pl-4 pr-10 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold text-gray-900 appearance-none cursor-pointer"
                  >
                    <option value="name">Pertinence (A-Z)</option>
                    <option value="price-low">Prix croissant</option>
                    <option value="price-high">Prix décroissant</option>
                    <option value="discount">Meilleures offres</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                </div>
              </div>
            </div>
          </aside>

          {/* Products Content */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-500 font-bold uppercase tracking-widest text-xs"
              >
                <span className="text-black">{filteredProducts.length}</span> pépites technologiques
              </motion.p>
              
              <div className="flex bg-gray-100 p-1.5 rounded-2xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-xl transition-all duration-300 ${viewMode === 'grid' ? 'bg-white shadow-lg text-black scale-105' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-xl transition-all duration-300 ${viewMode === 'list' ? 'bg-white shadow-lg text-black scale-105' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                <motion.div 
                  layout
                  className={
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 items-start'
                      : 'flex flex-col gap-8'
                  }
                >
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      addToCart={addToCart}
                      addToWishlist={addToWishlist}
                      isInWishlist={wishlist.some(item => item.id === product.id)}
                      viewMode={viewMode}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-32 text-center"
                >
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <Filter className="text-gray-300" size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Aucun produit trouvé</h3>
                  <p className="text-gray-500 max-w-xs">Essayez d'ajuster vos filtres pour trouver ce que vous cherchez.</p>
                  <button 
                    onClick={() => {
                      setSelectedCategory('');
                      setPriceRange([0, 1000]);
                      setSearchParams({});
                    }}
                    className="mt-8 text-blue-600 font-bold hover:underline"
                  >
                    Réinitialiser tous les filtres
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;