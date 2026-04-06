import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pt-24 pb-20">
      <SEO title="Contactez-nous" description="Besoin d'aide ? L'équipe AlexTech est à votre écoute pour toute question sur nos produits ou vos commandes." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <span className="inline-flex items-center space-x-2 text-blue-600 font-black uppercase tracking-widest text-[10px] mb-4">
            <Sparkles size={12} />
            <span>Support Client d'Excellence</span>
          </span>
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter uppercase">Une Question ? <span className="text-blue-600">Contactez-nous</span></h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {[
              { icon: Mail, label: 'Email', value: 'contact@alextech.fr', sub: 'Réponse sous 24h', color: 'bg-blue-50 text-blue-600' },
              { icon: Phone, label: 'Téléphone', value: '01 23 45 67 89', sub: 'Lun-Ven 9h-18h', color: 'bg-green-50 text-green-600' },
              { icon: MapPin, label: 'Bureaux', value: '75001 Paris, FR', sub: '123 Rue de la Tech', color: 'bg-purple-50 text-purple-600' },
              { icon: Clock, label: 'Horaires', value: '9h - 18h', sub: 'Ouvert le samedi', color: 'bg-orange-50 text-orange-600' }
            ].map((info, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <div className={`w-12 h-12 ${info.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <info.icon size={24} />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{info.label}</p>
                <p className="text-lg font-black text-gray-900 tracking-tight">{info.value}</p>
                <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">{info.sub}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Form & Map placeholder */}
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[3rem] shadow-sm border border-gray-100 p-10 md:p-16"
            >
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-10 flex items-center">
                Envoyez un message direct
                <div className="ml-4 h-px flex-grow bg-gray-50"></div>
              </h2>
              
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">C'est envoyé !</h3>
                  <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-2">Nous reviendrons vers vous sous peu.</p>
                </motion.div>
              ) : (
                <form id="contact-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Votre Nom</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Jean Dupont"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="jean@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Sujet</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all appearance-none"
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="commande">Question sur une commande</option>
                      <option value="produit">Information produit</option>
                      <option value="retour">Retour/Remboursement</option>
                      <option value="autre">Autre demande</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Message</label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Comment pouvons-nous vous aider ?"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 font-bold transition-all resize-none"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="group w-full md:w-auto px-12 py-5 bg-black text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all shadow-xl shadow-gray-200 flex items-center justify-center"
                    >
                      Envoyer le message
                      <Send size={16} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>

          {/* Social / FAQs side */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-black text-white rounded-[3rem] p-10 overflow-hidden relative shadow-2xl shadow-gray-200"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
              <h3 className="text-xl font-black uppercase tracking-tighter mb-4 relative z-10">Suivez-nous</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-8 leading-relaxed">
                Retrouvez nos dernières nouveautés et offres exclusives sur nos réseaux sociaux.
              </p>
              <div className="flex gap-4 relative z-10">
                {['IN', 'FB', 'TW', 'YT'].map(social => (
                  <button key={social} className="w-12 h-12 rounded-xl bg-white/10 hover:bg-blue-600 transition-colors font-black text-xs">
                    {social}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[3rem] border border-gray-100 p-10 shadow-sm"
            >
              <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-6">FAQ Rapide</h3>
              <div className="space-y-4">
                {[
                  'Quels sont les délais de livraison ?',
                  'Comment suivre ma commande ?',
                  'Quelle est votre politique de retour ?'
                ].map((q, i) => (
                  <button key={i} className="flex items-center justify-between w-full p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 group transition-all text-left">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 group-hover:text-blue-600">{q}</span>
                    <ArrowRight size={14} className="text-gray-300 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;