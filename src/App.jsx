import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import AdminBanner from './components/AdminBanner';
import PageTransition from './components/PageTransition';
import './App.css';

// Lazy loading des pages
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Legal = lazy(() => import('./pages/Legal'));
const Admin = lazy(() => import('./pages/Admin'));
const Contact = lazy(() => import('./pages/Contact'));
const Livraison = lazy(() => import('./pages/Livraison'));
const Retours = lazy(() => import('./pages/Retours'));
const Remboursement = lazy(() => import('./pages/Remboursement'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Account = lazy(() => import('./pages/Account'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

const LoadingSpinner = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
  </div>
);

function RouterContent({ 
  cart, addToCart, removeFromCart, updateCartQuantity, clearCart,
  wishlist, addToWishlist, removeFromWishlist,
  isAuthenticated, user, login, logout, register
}) {
  const location = useLocation();

  return (
    <>
      <Header 
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
        wishlistCount={wishlist.length}
        isAuthenticated={isAuthenticated}
        user={user}
        onLogout={logout}
      />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><Home addToCart={addToCart} addToWishlist={addToWishlist} /></PageTransition>} />
              <Route path="/shop" element={<PageTransition><Shop addToCart={addToCart} addToWishlist={addToWishlist} wishlist={wishlist} /></PageTransition>} />
              <Route path="/product/:id" element={<PageTransition><ProductDetail addToCart={addToCart} addToWishlist={addToWishlist} wishlist={wishlist} /></PageTransition>} />
              <Route path="/cart" element={
                <PageTransition>
                  <Cart 
                    cart={cart} 
                    removeFromCart={removeFromCart} 
                    updateCartQuantity={updateCartQuantity}
                    clearCart={clearCart}
                  />
                </PageTransition>
              } />
              <Route path="/checkout" element={<PageTransition><Checkout cart={cart} clearCart={clearCart} /></PageTransition>} />
              <Route path="/wishlist" element={
                <PageTransition>
                  <Wishlist 
                    wishlist={wishlist} 
                    removeFromWishlist={removeFromWishlist}
                    addToCart={addToCart}
                  />
                </PageTransition>
              } />
              <Route path="/admin" element={<PageTransition><Admin /></PageTransition>} />
              <Route path="/legal/:type" element={<PageTransition><Legal /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
              <Route path="/livraison" element={<PageTransition><Livraison /></PageTransition>} />
              <Route path="/retours" element={<PageTransition><Retours /></PageTransition>} />
              <Route path="/remboursement" element={<PageTransition><Remboursement /></PageTransition>} />
              <Route path="/faq" element={<PageTransition><FAQ /></PageTransition>} />
              <Route path="/account" element={
                isAuthenticated ? (
                  <PageTransition><Account user={user} onLogout={logout} /></PageTransition>
                ) : (
                  <PageTransition>
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Accès refusé</h2>
                        <p className="text-gray-600 mb-6">Vous devez être connecté pour accéder à cette page.</p>
                        <a href="/login" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                          Se connecter
                        </a>
                      </div>
                    </div>
                  </PageTransition>
                )
              } />
              <Route path="/login" element={
                isAuthenticated ? (
                  <PageTransition>
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Déjà connecté</h2>
                        <p className="text-gray-600 mb-6">Vous êtes déjà connecté à votre compte.</p>
                        <a href="/account" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                          Mon compte
                        </a>
                      </div>
                    </div>
                  </PageTransition>
                ) : (
                  <PageTransition><Login onLogin={login} /></PageTransition>
                )
              } />
              <Route path="/register" element={
                isAuthenticated ? (
                  <PageTransition>
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Déjà connecté</h2>
                        <p className="text-gray-600 mb-6">Vous êtes déjà connecté à votre compte.</p>
                        <a href="/account" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                          Mon compte
                        </a>
                      </div>
                    </div>
                  </PageTransition>
                ) : (
                  <PageTransition><Register onRegister={register} /></PageTransition>
                )
              } />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>

      <Footer />
    </>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showCookieBanner, setShowCookieBanner] = useState(true);
  const [showAdminBanner, setShowAdminBanner] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');
    const savedAuth = localStorage.getItem('isAuthenticated');
    const savedUser = localStorage.getItem('user');

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedAuth) setIsAuthenticated(JSON.parse(savedAuth));
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('isAuthenticated', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  const login = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const register = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const addToWishlist = (product) => {
    setWishlist(prevWishlist => {
      if (!prevWishlist.find(item => item.id === product.id)) {
        return [...prevWishlist, product];
      }
      return prevWishlist;
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist(prevWishlist => prevWishlist.filter(item => item.id !== productId));
  };

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen flex flex-col">
        <RouterContent 
          cart={cart}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          updateCartQuantity={updateCartQuantity}
          clearCart={clearCart}
          wishlist={wishlist}
          addToWishlist={addToWishlist}
          removeFromWishlist={removeFromWishlist}
          isAuthenticated={isAuthenticated}
          user={user}
          login={login}
          logout={logout}
          register={register}
        />
        
        {showCookieBanner && (
          <CookieBanner onAccept={() => setShowCookieBanner(false)} />
        )}
        
        {showAdminBanner && (
          <AdminBanner onClose={() => setShowAdminBanner(false)} />
        )}
      </div>
    </Router>
  );
}

export default App;
