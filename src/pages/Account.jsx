import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Lock, LogOut, Edit, Save, X, ShoppingBag, CreditCard, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';

const Account = ({ user, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [userInfo, setUserInfo] = useState(user || {
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@email.com',
    phone: '06 12 34 56 78',
    address: '123 Rue de la Paix',
    city: 'Paris',
    postalCode: '75001',
    country: 'France'
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [activeTab, setActiveTab] = useState('infos');

  const handleInfoChange = (field, value) => {
    setUserInfo(prev => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveInfo = () => {
    setIsEditing(false);
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    setIsChangingPassword(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pt-24 pb-20">
      <SEO title="Mon Compte" description="Gérez votre profil AlexTech, vos commandes et vos adresses de livraison." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <span className="inline-flex items-center space-x-2 text-blue-600 font-black uppercase tracking-widest text-[10px] mb-4">
            <Sparkles size={12} />
            <span>Espace Membre Privé</span>
          </span>
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter uppercase">Mon <span className="text-blue-600">Tableau de bord</span></h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sidebar Premium */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8">
              <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-[2rem] mb-8 border border-gray-100">
                <div className="relative mb-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-xl">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center border-4 border-white">
                    <Sparkles size={14} />
                  </div>
                </div>
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">{userInfo.firstName} {userInfo.lastName}</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{userInfo.email}</p>
              </div>
              
              <nav className="flex flex-col space-y-2">
                {[
                  { id: 'infos', label: 'Profil', icon: User },
                  { id: 'orders', label: 'Commandes', icon: ShoppingBag },
                  { id: 'addresses', label: 'Adresses', icon: MapPin },
                  { id: 'security', label: 'Sécurité', icon: Lock },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-between px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all duration-300 ${
                      activeTab === tab.id 
                        ? 'bg-black text-white shadow-xl translate-x-2' 
                        : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <tab.icon size={16} className="mr-3" />
                      <span>{tab.label}</span>
                    </div>
                    {activeTab === tab.id && <ChevronRight size={14} />}
                  </button>
                ))}
                
                <div className="pt-6 mt-6 border-t border-gray-50">
                  <button
                    onClick={onLogout}
                    className="flex items-center w-full px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={16} className="mr-3" />
                    <span>Se déconnecter</span>
                  </button>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-10"
              >
                {activeTab === 'infos' && (
                  <div className="space-y-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Profil Personnel</h2>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Gérez vos coordonnées</p>
                      </div>
                      <button
                        onClick={() => isEditing ? handleSaveInfo() : setIsEditing(true)}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all ${
                          isEditing 
                            ? 'bg-green-600 text-white shadow-lg shadow-green-100' 
                            : 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                        }`}
                      >
                        {isEditing ? <Save size={14} /> : <Edit size={14} />}
                        <span>{isEditing ? 'Sauvegarder' : 'Modifier'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Prénom</label>
                        <input
                          type="text"
                          value={userInfo.firstName}
                          onChange={(e) => handleInfoChange('firstName', e.target.value)}
                          disabled={!isEditing}
                          className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold disabled:opacity-60 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Nom</label>
                        <input
                          type="text"
                          value={userInfo.lastName}
                          onChange={(e) => handleInfoChange('lastName', e.target.value)}
                          disabled={!isEditing}
                          className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold disabled:opacity-60 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Email</label>
                        <input
                          type="email"
                          value={userInfo.email}
                          onChange={(e) => handleInfoChange('email', e.target.value)}
                          disabled={!isEditing}
                          className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold disabled:opacity-60 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Téléphone</label>
                        <input
                          type="tel"
                          value={userInfo.phone}
                          onChange={(e) => handleInfoChange('phone', e.target.value)}
                          disabled={!isEditing}
                          className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold disabled:opacity-60 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Historique de Commandes</h2>
                    <div className="space-y-4">
                      {[
                        { id: '#1001', date: '12/06/2024', total: '89,99 €', status: 'Livrée', color: 'text-green-600 bg-green-50' },
                        { id: '#1000', date: '05/06/2024', total: '49,99 €', status: 'En cours', color: 'text-orange-600 bg-orange-50' }
                      ].map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100 group hover:bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-300">
                          <div className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-black text-xs shadow-inner">#{order.id.slice(1)}</div>
                            <div>
                              <p className="text-sm font-black text-gray-900 uppercase">Commande {order.id}</p>
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{order.date}</p>
                            </div>
                          </div>
                          <div className="text-right flex items-center gap-6">
                            <div>
                              <p className="text-sm font-black text-gray-900">{order.total}</p>
                              <span className={`inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mt-1 ${order.color}`}>
                                {order.status}
                              </span>
                            </div>
                            <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'addresses' && (
                  <div className="space-y-10">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Mes Adresses</h2>
                      <button className="px-6 py-3 bg-black text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 transition-colors">Ajouter</button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-8 border-2 border-blue-600 bg-blue-50/20 rounded-3xl relative">
                        <div className="absolute top-6 right-6">
                          <div className="bg-blue-600 text-white p-1.5 rounded-full"><MapPin size={14} /></div>
                        </div>
                        <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-4">Adresse de Livraison</h4>
                        <p className="text-sm font-black text-gray-900">{userInfo.firstName} {userInfo.lastName}</p>
                        <p className="text-xs font-bold text-gray-500 mt-2 leading-relaxed">
                          {userInfo.address}<br />
                          {userInfo.postalCode} {userInfo.city}<br />
                          {userInfo.country}
                        </p>
                        <div className="flex gap-4 mt-6">
                          <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">Modifier</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'security' && (
                  <div className="space-y-10">
                    <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Sécurité & Confidentialité</h2>
                    
                    <div className="space-y-6">
                      <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                        <div className="flex items-center justify-between mb-8">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm"><Lock size={18} /></div>
                            <div>
                              <p className="text-sm font-black text-gray-900 uppercase">Mot de Passe</p>
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Dernière modification : il y a 3 mois</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => setIsChangingPassword(!isChangingPassword)}
                            className="px-6 py-3 border border-gray-200 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:shadow-lg transition-all"
                          >
                            Modifier
                          </button>
                        </div>

                        <AnimatePresence>
                          {isChangingPassword && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="space-y-6 overflow-hidden"
                            >
                              <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Mot de passe actuel</label>
                                <input
                                  type="password"
                                  className="w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Nouveau</label>
                                  <input
                                    type="password"
                                    className="w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Confirmation</label>
                                  <input
                                    type="password"
                                    className="w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                                  />
                                </div>
                              </div>
                              <button
                                onClick={handleChangePassword}
                                className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 transition-all shadow-xl shadow-gray-200"
                              >
                                Mettre à jour le mot de passe
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="p-8 bg-red-50 rounded-[2rem] border border-red-100 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-black text-red-600 uppercase tracking-tight">Supprimer mon compte</p>
                          <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest">Cette action est irréversible</p>
                        </div>
                        <button className="px-6 py-3 bg-red-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-red-700 transition-colors">Supprimer</button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Account;