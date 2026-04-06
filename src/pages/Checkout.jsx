import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Lock, Truck, ShieldCheck, ChevronLeft, ArrowRight, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const Checkout = ({ cart }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France',
    paymentMethod: 'card'
  });

  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal >= 250 ? 0 : 9.90;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simuler le traitement du paiement
    alert('Commande confirmée ! Vous recevrez un email de confirmation.');
    navigate('/');
  };

  if (cart.length === 0) {
    navigate('/shop');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pt-24 pb-20">
      <SEO title="Finaliser la commande" description="Sécurisez votre achat sur AlexTech. Paiement chiffré et livraison rapide." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link to="/cart" className="group inline-flex items-center text-gray-500 hover:text-black font-bold uppercase tracking-widest text-[10px] mb-2 transition-colors">
              <ChevronLeft size={14} className="mr-1 group-hover:-translate-x-1 transition-transform" />
              Retour au panier
            </Link>
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">Paiement <span className="text-blue-600">Sécurisé</span></h1>
          </motion.div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shadow-lg shadow-blue-200">1</div>
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Livraison</span>
            </div>
            <div className="w-8 h-px bg-gray-200"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-gray-100 text-gray-300 flex items-center justify-center text-xs font-black">2</div>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">Paiement</span>
            </div>
            <div className="w-8 h-px bg-gray-200"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-gray-100 text-gray-300 flex items-center justify-center text-xs font-black">3</div>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">Confirmation</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Checkout Main */}
          <div className="lg:col-span-8 space-y-8">
            {/* Shipping Info Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-10"
            >
              <h2 className="text-xl font-black text-gray-900 mb-8 uppercase tracking-tighter flex items-center">
                <Truck size={20} className="mr-3 text-blue-600" />
                Détails de Livraison
              </h2>
              
              <form id="checkout-form" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Prénom</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="ex: Jean"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Nom</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="ex: Dupont"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="jean.dupont@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Adresse complète</label>
                  <input
                    type="text"
                    name="address"
                    placeholder="123 rue de la Paix"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Ville</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Paris"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Code Postal</label>
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="75001"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                  />
                </div>
              </form>
            </motion.div>

            {/* Payment Options */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-10"
            >
              <h2 className="text-xl font-black text-gray-900 mb-8 uppercase tracking-tighter flex items-center">
                <ShieldCheck size={20} className="mr-3 text-blue-600" />
                Mode de Paiement
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`relative flex items-center p-6 rounded-2xl border-2 transition-all cursor-pointer ${formData.paymentMethod === 'card' ? 'border-blue-600 bg-blue-50/30' : 'border-gray-50 hover:border-gray-100'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <CreditCard className={`mr-4 ${formData.paymentMethod === 'card' ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div>
                    <p className="font-black text-xs uppercase tracking-widest text-gray-900">Carte Bancaire</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-0.5">Visa, Mastercard, Amex</p>
                  </div>
                </label>
                
                <label className={`relative flex items-center p-6 rounded-2xl border-2 transition-all cursor-pointer ${formData.paymentMethod === 'paypal' ? 'border-blue-600 bg-blue-50/30' : 'border-gray-50 hover:border-gray-100'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div className="w-6 h-6 mr-4 flex items-center justify-center font-black text-blue-800 italic">PP</div>
                  <div>
                    <p className="font-black text-xs uppercase tracking-widest text-gray-900">PayPal</p>
                    <p className="text-[10px] font-bold text-gray-400 mt-0.5">Paiement ultra rapide</p>
                  </div>
                </label>
              </div>

              {formData.paymentMethod === 'card' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-10 space-y-6 pt-10 border-t border-gray-50"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Numéro de carte</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="•••• •••• •••• ••••"
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all font-mono"
                      />
                      <CreditCard className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Expiration</label>
                      <input
                        type="text"
                        placeholder="MM / AA"
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all text-center"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">CVC / CVV</label>
                      <input
                        type="text"
                        placeholder="•••"
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all text-center"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Checkout Sidebar Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100/20 border border-gray-100 p-10">
              <h2 className="text-2xl font-black text-gray-900 mb-8 uppercase tracking-tighter">Ma Commande</h2>
              
              <div className="space-y-6 mb-10 max-h-60 overflow-y-auto pr-2 scrollbar-hide">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 shadow-inner">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow flex flex-col justify-center">
                      <h4 className="text-xs font-black text-gray-900 uppercase tracking-tight line-clamp-1">{item.name}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                        Qté: {item.quantity} • {item.price}€
                      </p>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-black text-gray-900">{(item.price * item.quantity).toFixed(0)}€</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-10 pt-8 border-t border-gray-50">
                <div className="flex justify-between items-center text-gray-500 font-bold uppercase tracking-widest text-[10px]">
                  <span>Sous-total</span>
                  <span className="text-gray-900">{subtotal.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between items-center text-gray-500 font-bold uppercase tracking-widest text-[10px]">
                  <span>Livraison</span>
                  <span className={shipping === 0 ? 'text-green-600' : 'text-gray-900'}>
                    {shipping === 0 ? 'GRATUIT' : `${shipping.toFixed(2)}€`}
                  </span>
                </div>
                <div className="h-px bg-gray-50 w-full"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-900">Total</span>
                  <span className="text-3xl font-black text-gray-900 tracking-tighter">{total.toFixed(2)}€</span>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-600 transition-all duration-300 shadow-2xl shadow-gray-200 transform active:scale-95 group mb-6"
              >
                Confirmer l'achat
                <ArrowRight size={16} className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex flex-col items-center gap-4 py-6 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="flex items-center text-green-600 font-black uppercase tracking-widest text-[9px]">
                  <Lock size={12} className="mr-2" />
                  <span>Chiffrement SSL 256-bits</span>
                </div>
                <div className="flex justify-center gap-4 text-gray-300">
                  <Shield size={20} />
                  <Lock size={20} />
                  <CreditCard size={20} />
                </div>
              </div>
            </div>
            
            {/* Help/Support info */}
            <div className="text-center px-10">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                Besoin d'aide ? Contactez notre support 24/7 au <span className="text-blue-600">01 23 45 67 89</span> ou par email à support@alextech.fr
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;