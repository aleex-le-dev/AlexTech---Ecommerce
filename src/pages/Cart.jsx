import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft, ShoppingBag, Truck, ShieldCheck, RefreshCcw, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';

const Cart = ({ cart, removeFromCart, updateCartQuantity }) => {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const FREE_SHIPPING_THRESHOLD = 250;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 9.90;
  const total = subtotal + shipping;
  const progressToFreeShipping = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <SEO title="Votre Panier" description="Votre panier AlexTech est vide. Découvrez nos derniers produits connectés." />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-gray-100">
            <ShoppingBag size={40} className="text-gray-300" />
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter uppercase">Votre panier est vide</h2>
          <p className="text-gray-500 font-medium mb-10 leading-relaxed">
            Il semble que vous n'ayez pas encore trouvé votre bonheur. Explorez notre collection exclusive de technologies innovantes.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center bg-black text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-600 transition-all duration-300 transform active:scale-95 shadow-xl shadow-gray-200"
          >
            Découvrir la boutique
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 py-24">
      <SEO title="Votre Panier" description={`Vous avez ${cart.length} articles dans votre panier AlexTech.`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link
            to="/shop"
            className="group inline-flex items-center text-gray-500 hover:text-black font-bold uppercase tracking-widest text-xs mb-6 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Continuer mes achats
          </Link>
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter uppercase">Mon Panier <span className="text-blue-600">({cart.length})</span></h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
              <div className="divide-y divide-gray-50">
                <AnimatePresence mode="popLayout">
                  {cart.map((item) => (
                    <motion.div 
                      key={item.id} 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="p-8 group"
                    >
                      <div className="flex flex-col sm:flex-row items-center gap-8">
                        <div className="relative w-32 h-32 flex-shrink-0 bg-gray-50 rounded-2xl overflow-hidden shadow-inner">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        
                        <div className="flex-grow text-center sm:text-left">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div>
                              <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                                {item.name}
                              </h3>
                              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">{item.category}</p>
                              <div className="mt-4 flex flex-wrap gap-2 justify-center sm:justify-start font-bold uppercase tracking-widest text-[10px]">
                                {item.selectedSize && <span className="bg-gray-100 px-3 py-1 rounded-full text-gray-600">Taille: {item.selectedSize}</span>}
                                {item.selectedColor && <span className="bg-gray-100 px-3 py-1 rounded-full text-gray-600">Couleur: {item.selectedColor}</span>}
                              </div>
                            </div>
                            
                            <div className="flex flex-col items-center sm:items-end justify-between sm:h-32">
                              <div className="flex items-center space-x-2">
                                <span className="text-2xl font-black text-gray-900">{item.price}€</span>
                                {item.originalPrice && (
                                  <span className="text-sm text-gray-400 line-through font-bold">{item.originalPrice}€</span>
                                )}
                              </div>
                              
                              <div className="flex flex-col items-center sm:items-end gap-4 pb-2">
                                <div className="flex items-center bg-gray-50 p-1 rounded-xl border border-gray-100">
                                  <button
                                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                    className="w-8 h-8 flex items-center justify-center hover:text-blue-600 transition-colors font-bold"
                                  >
                                    -
                                  </button>
                                  <span className="w-8 text-center font-black text-sm">{item.quantity}</span>
                                  <button
                                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center hover:text-blue-600 transition-colors font-bold"
                                  >
                                    +
                                  </button>
                                </div>
                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-gray-400 hover:text-red-500 transition-all duration-300 hover:scale-110 p-2"
                                >
                                  <Trash2 size={20} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100/20 border border-gray-100 p-10">
              <h2 className="text-2xl font-black text-gray-900 mb-8 uppercase tracking-tighter">Récapitulatif</h2>
              
              {/* Free Shipping Progress */}
              <div className="mb-10 p-6 bg-blue-50 rounded-3xl border border-blue-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-blue-600 font-black uppercase tracking-widest text-[10px]">
                    <Truck size={14} className="mr-2" />
                    <span>{subtotal >= FREE_SHIPPING_THRESHOLD ? 'Livraison Gratuite Offerte !' : 'Livraison Offerte'}</span>
                  </div>
                  <span className="text-[10px] font-black">{Math.round(progressToFreeShipping)}%</span>
                </div>
                <div className="h-2 bg-blue-200/50 rounded-full overflow-hidden mb-3">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressToFreeShipping}%` }}
                    className="h-full bg-blue-600"
                  />
                </div>
                {subtotal < FREE_SHIPPING_THRESHOLD && (
                  <p className="text-[10px] font-bold text-blue-900/60 leading-tight">
                    Ajoutez <span className="text-blue-600 font-black">{(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)}€</span> pour bénéficier de la livraison gratuite !
                  </p>
                )}
              </div>

              <div className="space-y-6 mb-10">
                <div className="flex justify-between items-center text-gray-500 font-bold uppercase tracking-widest text-xs">
                  <span>Sous-total</span>
                  <span className="text-gray-900">{subtotal.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between items-center text-gray-500 font-bold uppercase tracking-widest text-xs">
                  <span>Livraison estimée</span>
                  <span className={shipping === 0 ? 'text-green-600' : 'text-gray-900'}>
                    {shipping === 0 ? 'GRATUIT' : `${shipping.toFixed(2)}€`}
                  </span>
                </div>
                <div className="border-t border-gray-50 pt-6">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-black uppercase tracking-widest text-gray-900">Total TTC</span>
                    <span className="text-4xl font-black text-gray-900 leading-none">{total.toFixed(2)}€</span>
                  </div>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-600 transition-all duration-300 text-center block shadow-2xl shadow-gray-200 transform active:scale-95 group"
              >
                Passer la commande
                <ArrowLeft size={16} className="inline-block ml-2 rotate-180 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Security Badges */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-gray-50 pt-10">
                <div className="flex flex-col items-center text-center space-y-2">
                  <ShieldCheck size={18} className="text-green-600" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 leading-tight">Paiement 100% Sécurisé</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-2">
                  <RefreshCcw size={18} className="text-blue-600" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 leading-tight">Retours Sous 15 Jours</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-2">
                  <CreditCard size={18} className="text-purple-600" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 leading-tight">Multiple Options Paiement</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-2">
                  <Truck size={18} className="text-orange-600" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 leading-tight">Suivi Colis Temps Réel</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;