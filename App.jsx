import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Plus, Star, ChevronLeft, Heart, Minus, Play, ArrowRight, Quote, Mail, X, Trash2, User, MapPin } from 'lucide-react';
import './App.css'; 
import kintamaniImg from './assets/kintamani.jpg';
import vanillaLatteImg from './assets/vanilla_latte.jpg';
import darkRoastImg from './assets/dark_roast.jpg';
import doubleEspressoImg from './assets/double_espresso.jpg';
import artOfRoastingImg from './assets/art_of_roasting.jpg';
import v60GuideImg from './assets/v60_guide.jpg';
import frenchPressGuideImg from './assets/french_press_guide.jpg';
import espressoGuideImg from './assets/espresso_guide.jpg';
import logoImg from './assets/logo.png';

const categories = ["All Coffee", "Single Origin", "Macchiato", "Latte", "Americano", "Espresso"];
const roastLevels = ["All Roasts", "Light", "Medium", "Medium-Dark", "Dark"];

const products = [
  { 
    id: 1, 
    name: 'Kintamani Single Origin', 
    category: 'Single Origin', 
    price: 85000, 
    rating: 4.9, 
    image: kintamaniImg,
    description: 'A premium single origin from the highlands of Bali. Delivers a rich, full-bodied flavor with unique subtle notes.',
    notes: ['Dark Chocolate', 'Caramel', 'Citrus'],
    roast: 'Medium-Dark',
    origin: 'Bali, Indonesia'
  },
  { 
    id: 2, 
    name: 'Vanilla Latte', 
    category: 'Latte', 
    price: 55000, 
    rating: 4.6, 
    image: vanillaLatteImg,
    description: 'Smooth, creamy, and perfectly balanced. Our signature espresso combined with steamed milk and a hint of natural vanilla.',
    notes: ['Vanilla', 'Creamy', 'Sweet'],
    roast: 'Medium',
    origin: 'House Blend'
  },
  { 
    id: 3, 
    name: 'Dark Roast Americano', 
    category: 'Americano', 
    price: 45000, 
    rating: 4.9, 
    image: darkRoastImg,
    description: 'Bold and intense. Hot water poured over our signature dark roast espresso for a strong, uncompromising morning kick.',
    notes: ['Bold', 'Earthy', 'Dark Cocoa'],
    roast: 'Dark',
    origin: 'Sumatra Blend'
  },
  { 
    id: 4, 
    name: 'Double Espresso', 
    category: 'Espresso', 
    price: 40000, 
    rating: 4.7, 
    image: doubleEspressoImg,
    description: 'A concentrated shot of pure energy. Expertly dialed in to extract the perfect crema and intense flavor profile.',
    notes: ['Intense', 'Rich Crema', 'Nutty'],
    roast: 'Espresso Roast',
    origin: 'House Blend'
  },
];
const RoastingProcess = () => {
  return (
    <section className="mt-20 flex flex-col lg:flex-row gap-12 items-center">
      <div className="relative w-full lg:w-1/2 rounded-[2.5rem] overflow-hidden group aspect-square lg:aspect-auto lg:h-[500px]">
        <img 
          src={artOfRoastingImg}
          alt="Roasting Process" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
        <div className="absolute bottom-8 left-8">
           <span className="bg-[#F5EFE6] text-[#121212] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">Since 2018</span>
        </div>
      </div>
      <div className="w-full lg:w-1/2 space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">The Art of <br/><span className="text-[#E8A888]">Roasting</span></h2>
        <p className="text-gray-400 leading-relaxed text-sm md:text-base">
          We believe that exceptional coffee is a journey. From the high-altitude farms where our beans are nurtured to the precise moment they drop from our roaster, every step is a pursuit of perfection. Our master roasters carefully monitor temperature and airflow to bring out the unique flavor profile of every single origin.
        </p>
        <div className="grid grid-cols-2 gap-6 pt-4">
          <div className="flex flex-col gap-2">
            <div className="w-12 h-12 rounded-full bg-[#1E1E1E] flex items-center justify-center text-[#E8A888]">
              <Heart size={20} />
            </div>
            <h4 className="font-semibold text-white">Ethically Sourced</h4>
            <p className="text-xs text-gray-500">Direct trade with local farmers.</p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-12 h-12 rounded-full bg-[#1E1E1E] flex items-center justify-center text-[#E8A888]">
              <Star size={20} />
            </div>
            <h4 className="font-semibold text-white">Small Batch</h4>
            <p className="text-xs text-gray-500">Roasted daily for peak freshness.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Sarah Jenkins", role: "Coffee Enthusiast", text: "The Caramel Macchiato is simply divine. The best roast I've had in years. Highly recommended!", rating: 5 },
    { name: "Michael Chen", role: "Daily Brewer", text: "Incredible depth of flavor in the Sumatra blend. Delivery was fast and the packaging is gorgeous.", rating: 5 },
    { name: "Emma Watson", role: "Barista", text: "You can taste the quality and care in every sip. The espresso blend is perfectly balanced.", rating: 4 },
  ];

  return (
    <section className="mt-20">
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Loved by <span className="text-[#E8A888]">many</span></h2>
        <div className="flex gap-2">
           <button className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-[#1E1E1E] text-white"><ChevronLeft size={18}/></button>
           <button className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-[#1E1E1E] text-white"><ArrowRight size={18}/></button>
        </div>
      </div>
      <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6 md:mx-0 md:px-0">
        {reviews.map((r, i) => (
          <div key={i} className="min-w-[280px] md:min-w-[320px] bg-[#1E1E1E] p-6 rounded-[2rem] flex flex-col gap-4">
            <div className="flex text-[#F5EFE6]">
               {[...Array(r.rating)].map((_, j) => <Star key={j} size={14} className="fill-current" />)}
            </div>
            <p className="text-gray-300 text-sm leading-relaxed flex-grow">"{r.text}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-800">
               <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8A888] to-[#F2C7B1] flex items-center justify-center text-[#121212] font-bold text-sm">
                 {r.name.charAt(0)}
               </div>
               <div>
                 <h4 className="text-white text-sm font-semibold">{r.name}</h4>
                 <p className="text-gray-500 text-xs">{r.role}</p>
               </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const SubscriptionBanner = () => {
  return (
    <section className="mt-24">
      <div className="bg-gradient-to-r from-[#F2C7B1] to-[#E8A888] rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-[0_20px_40px_rgba(232,168,136,0.1)]">
        <div className="absolute -right-10 -bottom-20 opacity-20 pointer-events-none">
          <svg width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>
        </div>
        <div className="relative z-10 max-w-lg text-[#121212]">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">Never run out<br/>of coffee.</h2>
          <p className="text-[#121212]/80 font-medium mb-8">Subscribe and get your favorite freshly roasted beans delivered to your door every month. Save 15% on every order.</p>
          <button className="bg-[#121212] text-[#F5EFE6] px-8 py-4 rounded-full font-bold hover:bg-black transition-transform hover:scale-105 shadow-xl">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
};

const BrewingGuides = () => {
  const guides = [
    { title: "Perfect V60 Pour Over", time: "3 Mins", image: v60GuideImg },
    { title: "French Press Mastery", time: "4 Mins", image: frenchPressGuideImg },
    { title: "Dialing in Espresso", time: "5 Mins", image: espressoGuideImg },
  ];

  return (
    <section className="mt-24">
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Brewing <span className="text-[#E8A888]">Guides</span></h2>
        <a href="#" className="text-sm text-gray-400 hover:text-[#F5EFE6] transition-colors">View All</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {guides.map((g, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="relative w-full aspect-video rounded-[1.5rem] overflow-hidden mb-4">
              <img src={g.image} alt={g.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-[#F5EFE6]/90 backdrop-blur-sm flex items-center justify-center text-[#121212] transform translate-y-4 group-hover:translate-y-0 transition-all">
                  <Play size={20} className="ml-1" />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded-full text-white text-[10px] font-semibold">
                {g.time}
              </div>
            </div>
            <h3 className="text-white font-semibold mb-1 group-hover:text-[#E8A888] transition-colors">{g.title}</h3>
            <p className="text-gray-500 text-xs">Watch Video</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="mt-24 pt-16 pb-8 border-t border-[#1E1E1E]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="lg:col-span-1">
           <h2 className="text-2xl font-bold text-white mb-6">Cava<span className="text-[#E8A888]">Roast.</span></h2>
           <p className="text-gray-400 text-sm leading-relaxed mb-6">Elevating your daily ritual with meticulously crafted roasts. From bean to cup, we ensure perfection.</p>
           <div className="flex gap-4">
             <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#F5EFE6] hover:text-[#121212] transition-colors font-bold text-xs">IG</a>
             <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#F5EFE6] hover:text-[#121212] transition-colors font-bold text-xs">TW</a>
             <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#F5EFE6] hover:text-[#121212] transition-colors font-bold text-xs">FB</a>
           </div>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Shop</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-[#F5EFE6] transition-colors">All Coffee</a></li>
            <li><a href="#" className="hover:text-[#F5EFE6] transition-colors">Equipment</a></li>
            <li><a href="#" className="hover:text-[#F5EFE6] transition-colors">Merchandise</a></li>
            <li><a href="#" className="hover:text-[#F5EFE6] transition-colors">Gift Cards</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-[#F5EFE6] transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-[#F5EFE6] transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-[#F5EFE6] transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-[#F5EFE6] transition-colors">Wholesale</a></li>
          </ul>
        </div>
        
        <div className="lg:col-span-1">
          <h4 className="text-white font-semibold mb-6">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive releases and roasting insights.</p>
          <div className="flex bg-[#1E1E1E] rounded-full p-1 border border-gray-800 focus-within:border-[#E8A888] transition-colors">
            <div className="pl-4 flex items-center text-gray-500">
              <Mail size={16} />
            </div>
            <input type="email" placeholder="Your email" className="bg-transparent border-none outline-none text-white text-sm px-3 py-3 w-full" />
            <button className="bg-[#F5EFE6] text-[#121212] px-6 rounded-full font-semibold text-sm hover:bg-white transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#1E1E1E] text-xs text-gray-600">
        <p>© 2026 CavaRoast. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

// --- Cart Drawer Component ---
const CartDrawer = ({ isOpen, onClose, cartItems, onRemoveItem, onUpdateQuantity, onCheckout }) => {
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const subtotal = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  
  // Logic for Free Shipping (Target Rp 200.000)
  const shippingTarget = 150000;
  const progress = Math.min((subtotal / shippingTarget) * 100, 100);
  const remaining = shippingTarget - subtotal;

  const handleCheckout = () => {
    if (!customerName || !customerAddress) return alert("Please fill in your name and delivery address.");
    
    let message = `*PESANAN BARU - CAVAROAST*\n\n`;
    message += `*Nama:* ${customerName}\n`;
    message += `*Alamat:* ${customerAddress}\n\n`;
    message += `*Detail Pesanan:*\n`;
    cartItems.forEach(item => {
      message += `- ${item.quantity}x ${item.product.name} (${item.pack})\n`;
    });
    message += `\n*Total Bayar: Rp ${subtotal.toLocaleString('id-ID')}*\n\nMohon konfirmasi pesanan dan ongkir. Terima kasih!`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/628983317309?text=${encodedMessage}`, '_blank');
    
    onCheckout();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
          />
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#121212] z-[150] flex flex-col shadow-2xl"
          >
            {/* Header Bag */}
            <div className="p-6 md:p-8 flex justify-between items-center border-b border-white/5">
              <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                Your Bag <span className="text-white/20 font-light text-lg">({cartItems.length})</span>
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-gray-400 transition-all"><X size={24} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-6 md:px-8 py-6 space-y-6">
              {/* Shipping Progress */}
              {cartItems.length > 0 && (
                <div className="mb-2">
                   <div className="flex justify-between items-end mb-2">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                        {subtotal >= shippingTarget ? "✨ Free shipping unlocked" : `Add Rp ${remaining.toLocaleString('id-ID')} for free shipping`}
                      </p>
                   </div>
                   <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-gradient-to-r from-[#E8A888] to-[#F5EFE6]"
                      />
                   </div>
                </div>
              )}

              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <ShoppingBag size={48} className="mb-4 opacity-5" />
                  <p className="text-xs uppercase tracking-[0.3em] font-medium opacity-30">Bag is empty</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.cartId} className="flex gap-5 relative group bg-white/[0.02] p-3 rounded-2xl border border-white/5">
                    <div className="w-20 h-20 flex-shrink-0 bg-[#1E1E1E] rounded-xl overflow-hidden shadow-xl">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-white font-semibold text-xs md:text-sm line-clamp-1 pr-4">{item.product.name}</h3>
                        <button onClick={() => onRemoveItem(item.cartId)} className="text-gray-600 hover:text-red-400 transition-colors"><Trash2 size={14}/></button>
                      </div>
                      <p className="text-white/30 text-[10px] uppercase tracking-widest mb-4">{item.pack} • {item.product.category}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-[#E8A888] font-bold text-xs md:text-sm">Rp {(item.product.price * item.quantity).toLocaleString('id-ID')}</span>
                        <div className="flex items-center gap-3 md:gap-4 bg-white/5 rounded-full px-3 py-1 border border-white/5">
                          <button onClick={() => onUpdateQuantity(item.cartId, item.quantity - 1)} className="text-white/40 hover:text-[#E8A888] transition-colors"><Minus size={12}/></button>
                          <span className="text-white text-[10px] md:text-xs font-bold w-3 text-center">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)} className="text-white/40 hover:text-[#E8A888] transition-colors"><Plus size={12}/></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 md:p-8 bg-[#1E1E1E] border-t border-white/5 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.4)]">
                <div className="grid grid-cols-1 gap-4 mb-6">
                  <div className="bg-[#121212] rounded-2xl p-3 flex items-center gap-3 border border-white/5 focus-within:border-[#E8A888]/30 transition-all">
                    <User size={16} className="text-white/20" />
                    <input 
                      type="text" placeholder="Nama Lengkap" value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="bg-transparent w-full outline-none text-white text-sm placeholder:text-white/10"
                    />
                  </div>
                  <div className="bg-[#121212] rounded-2xl p-3 flex items-start gap-3 border border-white/5 focus-within:border-[#E8A888]/30 transition-all">
                    <MapPin size={16} className="text-white/20 mt-1" />
                    <textarea 
                      placeholder="Alamat Pengiriman" 
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="bg-transparent w-full outline-none text-white text-sm placeholder:text-white/10 resize-none h-16"
                    />
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span>Subtotal</span>
                    <span className="text-white font-medium">Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="pt-2 border-t border-white/5 flex justify-between items-end">
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Total Pay</span>
                    <span className="text-white text-xl md:text-2xl font-bold">Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                </div>
                <motion.button 
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCheckout}
                  className="w-full bg-[#E8A888] text-[#121212] py-4 rounded-xl font-extrabold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl shadow-[#E8A888]/5"
                >
                  Checkout Now
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const App = () => {
  const [activeCategory, setActiveCategory] = useState("All Coffee");
  const [activeRoast, setActiveRoast] = useState("All Roasts");
  const [sortBy, setSortBy] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState("");

  const triggerToast = (itemName) => {
    setLastAddedItem(itemName);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Filter logic combining category and search
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === "All Coffee" || p.category === activeCategory;
    const matchesRoast = activeRoast === "All Roasts" || p.roast === activeRoast;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesRoast && matchesSearch;
  });

  // Sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const addToCart = (product, pack = "250g", quantity = 1) => {
    const newItem = {
      cartId: Date.now().toString(), // unique ID for cart item to handle multiples of same product
      product,
      pack,
      quantity
    };
    setCartItems(prev => [...prev, newItem]);
    triggerToast(product.name);
  };

  const updateCartQuantity = (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev => prev.map(item => item.cartId === cartId ? { ...item, quantity: newQuantity } : item));
  };

  const removeCartItem = (cartId) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => {
    setCartItems([]);
    setIsCartOpen(false);
  };

  // If a product is selected, show the detail view (mimicking the second screen)
  if (selectedProduct) {
    return <ProductDetail product={selectedProduct} onBack={() => setSelectedProduct(null)} onAddToCart={addToCart} />;
  }

  return (
    <div className="min-h-screen bg-[#121212] font-sans pb-24 md:pb-12 text-white relative">
      
      {/* Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, x: "-50%" }}
            className="fixed bottom-24 md:bottom-10 left-1/2 z-[200] bg-[#F5EFE6] text-[#121212] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 min-w-[300px]"
          >
            <div className="w-10 h-10 rounded-full bg-[#121212] text-[#E8A888] flex items-center justify-center">
              <ShoppingBag size={18} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Added to bag</p>
              <p className="text-sm font-bold truncate max-w-[180px]">{lastAddedItem}</p>
            </div>
            <button onClick={() => setIsCartOpen(true)} className="ml-auto text-xs font-bold border-b-2 border-[#121212]">
              VIEW
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-[100] bg-[#121212]/90 backdrop-blur-md border-b border-white/5">
        <div className="px-6 py-4 md:px-12 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center h-12">
          <img 
            src={logoImg} 
            alt="Kava Roast Logo" 
            className="h-10 md:h-12 w-auto object-contain"
          />
        </div>
        <div className="flex gap-4 items-center">
          {isSearchOpen ? (
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 200, opacity: 1 }}
              className="relative"
            >
              <input 
                type="text" 
                placeholder="Search coffee..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 text-white rounded-full py-2.5 pl-4 pr-10 border border-white/10 outline-none focus:border-[#E8A888] text-sm"
              />
              <button onClick={() => {setIsSearchOpen(false); setSearchQuery("");}} className="absolute right-3 top-3 text-gray-500 hover:text-white">
                <X size={18} />
              </button>
            </motion.div>
          ) : (
            <button onClick={() => setIsSearchOpen(true)} className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center hover:bg-[#1E1E1E] transition-colors">
              <Search size={20} className="text-gray-300" />
            </button>
          )}

          <button onClick={() => setIsCartOpen(true)} className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center relative hover:bg-[#1E1E1E] transition-colors">
            <ShoppingBag size={20} className="text-gray-300" />
            {cartItems.length > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-[#E8A888] text-[#121212] flex items-center justify-center text-[10px] font-bold rounded-full border-2 border-[#121212]">
                {cartItems.length}
              </span>
            )}
          </button>
        </div>
        </div>
      </header>

      <main className="px-6 md:px-12 max-w-7xl mx-auto space-y-10">
        
        {/* Hero Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-gradient-to-br from-[#F5EFE6] to-[#E4DCCF] rounded-[2.5rem] p-8 md:p-14 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-10 shadow-[0_20px_40px_rgba(245,239,230,0.05)]"
        >
          {/* Decorative background patterns */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/40 blur-[60px] rounded-full mix-blend-overlay"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#E8A888]/20 blur-[60px] rounded-full mix-blend-overlay pointer-events-none"></div>
          
          <div className="relative z-10 max-w-md">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.2 }}
               className="inline-flex items-center gap-2 bg-[#121212]/5 px-4 py-1.5 rounded-full text-[#121212] text-xs font-bold uppercase tracking-widest mb-6 border border-[#121212]/10 backdrop-blur-sm"
             >
               <span className="text-[#E8A888] text-base leading-none">★</span> Best Seller
             </motion.div>
             
             <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="text-[#121212] text-5xl md:text-6xl lg:text-[4rem] font-bold leading-[1.05] mb-6 tracking-tight"
             >
               Start your day<br/>with <span className="text-[#E8A888]">coffee.</span>
             </motion.h1>
             
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 }}
               className="text-[#121212]/70 text-base md:text-lg mb-8 max-w-sm font-medium leading-relaxed"
             >
               Boost your productivity and build your mood with a glass of premium coffee in the morning.
             </motion.p>
             
             <motion.button 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="bg-[#121212] text-[#F5EFE6] px-8 py-4 md:px-10 rounded-full font-semibold hover:bg-black transition-all duration-300 w-full md:w-auto shadow-xl shadow-black/20 flex items-center justify-center gap-3 group"
             >
               Order Now
               <div className="w-8 h-8 rounded-full bg-[#F5EFE6]/10 flex items-center justify-center group-hover:bg-[#E8A888] transition-colors">
                 <ShoppingBag size={14} className="text-[#F5EFE6] group-hover:text-[#121212] transition-colors" />
               </div>
             </motion.button>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
            className="relative z-10 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 flex-shrink-0 mt-8 md:mt-0"
          >
             <div className="absolute inset-0 bg-[#E8A888]/30 rounded-full blur-2xl transform translate-y-4"></div>
             <img 
               src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
               alt="Featured Coffee" 
               className="w-full h-full object-cover rounded-full shadow-2xl relative z-10 border-[6px] border-[#F5EFE6]"
             />
             
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
               className="absolute -bottom-4 -left-4 md:-left-8 bg-[#121212] text-[#F5EFE6] px-6 py-3 rounded-full text-sm font-bold shadow-2xl border-4 border-[#F5EFE6] z-20 flex items-center gap-2"
             >
               <span className="text-[#E8A888] text-lg">30%</span> OFF
             </motion.div>
             
             <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
               className="absolute top-4 -right-4 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full shadow-xl border-4 border-[#F5EFE6] z-20 flex items-center gap-1.5"
             >
               <Star size={16} className="text-[#E8A888] fill-[#E8A888]" />
               <span className="text-[#121212] font-bold text-sm">4.8</span>
             </motion.div>
          </motion.div>
        </motion.div>

        {/* Categories */}
        <div className="overflow-x-auto no-scrollbar pb-2 -mx-6 px-6 md:mx-0 md:px-0">
          <div className="flex gap-3 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-colors relative ${
                  activeCategory === cat 
                    ? 'bg-[#F5EFE6] text-[#121212]' 
                    : 'bg-transparent text-gray-400 border border-gray-800 hover:border-gray-600'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-[#F5EFE6] rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Roast Level Filter */}
        <div className="overflow-x-auto no-scrollbar pb-2 -mx-6 px-6 md:mx-0 md:px-0">
          <div className="flex gap-3 min-w-max items-center">
            <span className="text-gray-500 text-xs font-bold uppercase mr-2">Roast:</span>
            {roastLevels.map((roast) => (
              <button
                key={roast}
                onClick={() => setActiveRoast(roast)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeRoast === roast ? 'bg-[#E8A888] text-[#121212]' : 'text-gray-500 border border-gray-800'
                }`}
              >{roast}</button>
            ))}
          </div>
        </div>

        {/* Results Info & Sorting */}
        <div className="flex justify-between items-center px-2">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
            Menampilkan {sortedProducts.length} Produk
          </p>
          <div className="flex justify-end">
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#1E1E1E] text-gray-400 text-xs font-bold py-2 px-4 rounded-full border border-gray-800 outline-none focus:border-[#E8A888] cursor-pointer"
            >
              <option value="default">Sort: Default</option>
              <option value="price-low">Harga: Terendah</option>
              <option value="price-high">Harga: Tertinggi</option>
              <option value="rating">Rating Terbaik</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 min-h-[300px]">
          <AnimatePresence mode='popLayout'>
          {sortedProducts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="col-span-full flex flex-col items-center justify-center py-20 text-gray-500"
            >
              <Search size={48} className="mb-4 opacity-20" />
              <p className="text-lg font-medium text-white/50">Oops! Kopi tidak ditemukan</p>
              <p className="text-sm">Coba cari dengan kata kunci lain.</p>
            </motion.div>
          ) : (
            sortedProducts.map((product, idx) => (
            <motion.div 
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedProduct(product)}
              className="bg-[#1E1E1E] rounded-[2rem] p-4 flex flex-col h-full cursor-pointer group hover:bg-[#252525] transition-colors"
            >
              <div className="relative w-full aspect-square rounded-[1.5rem] overflow-hidden mb-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1">
                  <Star size={12} className="text-[#F5EFE6] fill-[#F5EFE6]" />
                  <span className="text-white text-xs font-semibold">{product.rating}</span>
                </div>
              </div>
              
              <div className="flex-grow flex flex-col justify-between">
                <h3 className="text-white font-semibold text-base mb-1 line-clamp-2">{product.name}</h3>
                <p className="text-gray-400 text-[10px] uppercase tracking-wide mb-4">{product.roast}</p>
                
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-white font-bold text-lg">Rp {product.price.toLocaleString('id-ID')}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    className="w-10 h-10 rounded-full bg-[#F5EFE6] text-[#121212] flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
            ))
          )}
          </AnimatePresence>
        </div>
        
        <RoastingProcess />
        <Testimonials />
        <SubscriptionBanner />
        <BrewingGuides />
        <Footer />
        
      </main>
      
      {/* Mobile Bottom Nav (visible only on small screens to mimic app) */}
      <nav className="md:hidden fixed bottom-0 w-full bg-[#121212] border-t border-gray-800 p-4 pb-8 z-50 flex justify-around">
         <button className="text-[#F5EFE6]"><Star size={24} className="fill-current" /></button>
         <button className="text-gray-500 hover:text-[#F5EFE6] transition-colors"><Search size={24} /></button>
         <button onClick={() => setIsCartOpen(true)} className="text-gray-500 hover:text-[#F5EFE6] transition-colors relative">
           <ShoppingBag size={24} />
           {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#E8A888] text-[#121212] flex items-center justify-center text-[10px] font-bold rounded-full">
                {cartItems.length}
              </span>
            )}
         </button>
         <button className="text-gray-500 hover:text-[#F5EFE6] transition-colors"><Heart size={24} /></button>
      </nav>
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
        onRemoveItem={removeCartItem} 
        onUpdateQuantity={updateCartQuantity} 
        onCheckout={clearCart}
      />
    </div>
  );
};

// --- Product Detail View (The Right Screen in Dribbble) ---
const ProductDetail = ({ product, onBack, onAddToCart }) => {
  const [pack, setPack] = useState("500g");
  const packs = ["250g", "500g", "1000g"];
  const [quantity, setQuantity] = useState(1);

  return (
    <motion.div 
      initial={{ opacity: 0, x: '100%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '100%' }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] bg-gradient-to-b from-[#F2C7B1] to-[#E8A888] overflow-hidden flex flex-col md:flex-row"
    >
      {/* Top/Left Area: Image and Header */}
      <div className="relative flex-1 flex flex-col pt-12 px-6 md:p-12">
        <div className="flex justify-between items-center relative z-20">
          <button 
            onClick={onBack}
            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-[#121212] hover:bg-white/40 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-[#121212] hover:bg-white/40 transition-colors">
            <Heart size={24} />
          </button>
        </div>
        
        <div className="flex-1 flex items-center justify-center relative z-10 mt-10 md:mt-0">
           {/* Decorative elements behind coffee */}
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] md:w-[120%] md:h-[120%] border-[2px] border-dashed border-white/20 rounded-full pointer-events-none z-0"
           />
           <motion.div 
             animate={{ rotate: -360 }}
             transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] md:w-[140%] md:h-[140%] border-[1px] border-white/10 rounded-full pointer-events-none z-0"
           />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-white/30 rounded-full blur-[100px] z-0"></div>
           
           <h1 className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12rem] xl:text-[18rem] font-bold text-white/10 whitespace-nowrap pointer-events-none z-0 tracking-tighter">
              PREMIUM
           </h1>

           {/* Vertical text on left */}
           <div className="hidden md:block absolute left-4 lg:left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-white/30 font-bold tracking-[0.5em] uppercase text-sm whitespace-nowrap pointer-events-none">
             {product.origin || "Bali Specialty Coffee"}
           </div>

           {/* Floating badges */}
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.5 }}
             className="hidden md:flex absolute top-1/4 -left-4 lg:-left-12 bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/30 shadow-xl z-20 items-center gap-2 pointer-events-none"
           >
             <Star size={14} className="text-[#121212] fill-[#121212]" />
             <span className="text-[#121212] font-bold text-xs">Top Rated</span>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.6 }}
             className="hidden md:block absolute bottom-1/4 -right-4 lg:-right-12 bg-[#121212] px-4 py-3 rounded-2xl border border-gray-800 shadow-xl z-20 pointer-events-none"
           >
             <span className="text-[#E8A888] font-bold text-xs uppercase tracking-wider">100% Arabica</span>
           </motion.div>

           <motion.img 
             initial={{ scale: 0.8, y: 50 }}
             animate={{ scale: 1, y: 0 }}
             transition={{ delay: 0.2, type: "spring" }}
             src={product.image} 
             alt={product.name} 
             className="w-[85%] max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl aspect-[4/5] object-cover rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.3)] relative z-10 border-[12px] border-white/20"
           />
        </div>
      </div>

      {/* Bottom/Right Area: Info Card */}
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ delay: 0.1, type: "spring", damping: 25, stiffness: 180 }}
        className="bg-[#121212] rounded-t-[3rem] md:rounded-l-[3rem] md:rounded-tr-none p-8 pb-12 md:p-12 flex-1 md:max-w-lg lg:max-w-xl flex flex-col z-20 shadow-[0_-20px_40px_rgba(0,0,0,0.1)] overflow-y-auto"
      >
        <div className="w-16 h-1.5 bg-gray-800 rounded-full mx-auto mb-8 md:hidden"></div>
        
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-3xl font-bold text-white leading-tight max-w-[70%]">{product.name}</h2>
          <div className="flex items-center gap-1 bg-[#1E1E1E] px-3 py-1.5 rounded-full border border-gray-800">
            <Star size={16} className="text-[#F5EFE6] fill-[#F5EFE6]" />
            <span className="text-white font-semibold">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {product.description || "A premium blend of meticulously selected arabica beans, roasted to perfection to deliver a rich, full-bodied flavor with subtle notes of caramel and dark chocolate. Perfect for starting your day."}
        </p>

        {/* Dynamic Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#1E1E1E] p-3 rounded-2xl border border-gray-800 flex flex-col justify-center">
             <p className="text-[10px] text-gray-500 mb-1 uppercase tracking-wider font-bold">Origin</p>
             <p className="text-sm font-semibold text-white">{product.origin || "Bali, Indonesia"}</p>
          </div>
          <div className="bg-[#1E1E1E] p-3 rounded-2xl border border-gray-800 flex flex-col justify-center">
             <p className="text-[10px] text-gray-500 mb-1 uppercase tracking-wider font-bold">Roast Level</p>
             <p className="text-sm font-semibold text-white">{product.roast || "Medium Dark"}</p>
          </div>
        </div>

        {/* Tasting Notes */}
        <div className="mb-8">
           <h3 className="text-white text-xs uppercase tracking-wider font-bold mb-3 text-gray-500">Tasting Notes</h3>
           <div className="flex flex-wrap gap-2">
             {(product.notes || ["Caramel", "Chocolate"]).map(note => (
               <span key={note} className="px-3 py-1.5 rounded-full border border-[#E8A888]/30 text-[#E8A888] text-xs font-semibold bg-[#E8A888]/10">
                 {note}
               </span>
             ))}
           </div>
        </div>

        <h3 className="text-white text-xs uppercase tracking-wider font-bold mb-3 text-gray-500">Volume Pack</h3>
        <div className="flex gap-4 mb-8">
          {packs.map(p => (
            <button
              key={p}
              onClick={() => setPack(p)}
              className={`flex-1 py-4 rounded-2xl font-semibold border-2 transition-all ${
                pack === p 
                  ? 'border-[#F5EFE6] text-[#F5EFE6]' 
                  : 'border-[#1E1E1E] text-gray-500 hover:border-gray-600'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-6 mt-auto">
          <div className="flex items-center bg-[#1E1E1E] rounded-full border border-gray-800 p-1">
             <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-white"><Minus size={20}/></button>
             <span className="w-8 text-center font-bold text-white">{quantity}</span>
             <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-white"><Plus size={20}/></button>
          </div>
          
          <button 
            onClick={() => {
              onAddToCart(product, pack, quantity);
              onBack();
            }}
            className="flex-1 bg-[#F5EFE6] text-[#121212] h-16 rounded-full font-bold text-lg flex items-center justify-center hover:bg-white transition-colors shadow-lg shadow-[#F5EFE6]/10"
          >
            Add to Bag | Rp {(product.price * quantity).toLocaleString('id-ID')}
          </button>
        </div>

      </motion.div>
    </motion.div>
  );
};

export default App;
