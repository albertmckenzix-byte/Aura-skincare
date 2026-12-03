import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryBar from './components/CategoryBar';
import BestSellers from './components/BestSellers';
import PromoBanners from './components/PromoBanners';
import PressAndNewsletter from './components/PressAndNewsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ShopPage from './pages/ShopPage';
import AboutPage from './pages/AboutPage';
import CollectionsPage from './pages/CollectionsPage';
import CheckoutPage from './pages/CheckoutPage';
import { ALL_PRODUCTS } from './data/productsData';

const INITIAL_CART_PRODUCT = ALL_PRODUCTS.find((p) => p.id === 'p3') || ALL_PRODUCTS[0];

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'shop' | 'collections' | 'about' | 'checkout'
  const [shopCategory, setShopCategory] = useState('all');
  const [collectionsBrand, setCollectionsBrand] = useState('all');

  const [cartItems, setCartItems] = useState([
    {
      id: INITIAL_CART_PRODUCT.id,
      name: INITIAL_CART_PRODUCT.name,
      price: INITIAL_CART_PRODUCT.price,
      quantity: 1,
      image: INITIAL_CART_PRODUCT.image,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Router navigation helper
  const handleNavigate = (view, param = 'all') => {
    setCurrentView(view);
    if (view === 'collections') {
      setCollectionsBrand(param || 'all');
    } else if (param) {
      setShopCategory(param);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart actions
  const handleAddToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity,
          image: product.image,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col">
      {/* 1. Sticky Header with view status and dropdown navigation */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        currentView={currentView}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area offset for fixed header */}
      <main className="flex-1 pt-28">
        {currentView === 'shop' ? (
          /* DEDICATED SHOP ALL PRODUCTS PAGE */
          <ShopPage
            key={shopCategory}
            initialCategory={shopCategory}
            onNavigateHome={() => handleNavigate('home')}
            onAddToCart={handleAddToCart}
          />
        ) : currentView === 'collections' ? (
          /* DEDICATED BRANDS & COLLECTIONS PAGE */
          <CollectionsPage
            key={collectionsBrand}
            initialBrand={collectionsBrand}
            onNavigateHome={() => handleNavigate('home')}
            onAddToCart={handleAddToCart}
          />
        ) : currentView === 'about' ? (
          /* DEDICATED ABOUT US PAGE */
          <AboutPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={(category = 'all') => handleNavigate('shop', category)}
          />
        ) : currentView === 'checkout' ? (
          /* DEDICATED CHECKOUT PAGE */
          <CheckoutPage
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateShop={() => handleNavigate('shop', 'all')}
          />
        ) : (
          /* HOME LANDING PAGE */
          <>
            <Hero onNavigate={handleNavigate} />
            <CategoryBar onNavigate={handleNavigate} />
            <BestSellers onAddToCart={handleAddToCart} onNavigate={handleNavigate} />
            <PromoBanners onNavigate={handleNavigate} />
            <PressAndNewsletter />
          </>
        )}
      </main>

      {/* Site Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Slide-over Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          handleNavigate('checkout');
        }}
        onShop={() => {
          setIsCartOpen(false);
          handleNavigate('shop', 'all');
        }}
      />
    </div>
  );
}

export default App;
