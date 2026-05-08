const { useState, useEffect } = React;

const INITIAL_PRODUCTS = [
    { id: 1, name: "Premium Headphones", price: 100, category: "Electronics", stock: 1, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      description: "Experience immersive sound with noise-cancelling technology and comfortable earcups for extended listening." },
    { id: 2, name: "Minimalist Watch", price: 100, category: "Accessories", stock: 10, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      description: "A sleek and elegant timepiece designed for modern aesthetics and everyday wear. Water-resistant." },
    { id: 3, name: "Ergonomic Chair", price: 100, category: "Furniture", stock: 5, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500",
      description: "Designed for ultimate comfort and support during long work hours, featuring adjustable lumbar and headrest." },
    { id: 4, name: "Smart Speaker", price: 100, category: "Electronics", stock: 8, image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=500",
      description: "Voice-controlled speaker with rich audio, smart home integration, and access to your favorite music services." },
];

const App = () => {
    const [shopName] = useState("Rakk Store");
    const [products, setProducts] = useState(JSON.parse(localStorage.getItem('rakk_products')) || INITIAL_PRODUCTS);
    const [cart, setCart] = useState([]);
    const [systemStatus, setSystemStatus] = useState(localStorage.getItem('rakk_system_status') || 'Online'); // System Control
    // Load user and orders from localStorage on startup
    const [currentUser, setCurrentUser] = useState(localStorage.getItem('rakk_user'));
    const [orders, setOrders] = useState(JSON.parse(localStorage.getItem('rakk_orders') || '[]'));
    
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [view, setView] = useState('shop'); // 'shop', 'history', or 'admin'
    const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' or 'payment'

    useEffect(() => {
        if (currentUser) localStorage.setItem('rakk_user', currentUser);
        else localStorage.removeItem('rakk_user');
    }, [currentUser]);

    useEffect(() => {
        localStorage.setItem('rakk_orders', JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        localStorage.setItem('rakk_system_status', systemStatus);
    }, [systemStatus]);

    useEffect(() => {
        localStorage.setItem('rakk_products', JSON.stringify(products));
    }, [products]);

    const addToCart = (product) => {
        const productInStore = products.find(p => p.id === product.id);
        if (!productInStore || productInStore.stock <= 0) {
            alert("Sorry, this item is out of stock!");
            return;
        }

        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                if (existing.quantity >= productInStore.stock) {
                    alert("Maximum available stock reached for this item.");
                    return prev;
                }
                return prev.map(item => 
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const handleProductClick = (product) => {
        setSelectedProduct(product);
        setIsProductModalOpen(true);
    };

    const updateQty = (id, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const product = products.find(p => p.id === id);
                const nextQty = item.quantity + delta;
                if (delta > 0 && product && nextQty > product.stock) {
                    alert("Cannot add more. Stock limit reached!");
                    return item;
                }
                return { ...item, quantity: Math.max(1, item.quantity + delta) };
            }
            return item;
        }));
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const handleCheckoutAction = (paymentMethod) => {
        if (checkoutStep === 'cart') {
            setCheckoutStep('payment');
        } else {
            // Update products stock levels based on purchase
            setProducts(prevProducts => prevProducts.map(p => {
                const cartItem = cart.find(item => item.id === p.id);
                if (cartItem) {
                    return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
                }
                return p;
            }));

            // Finalizing order
            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const newOrder = {
                id: `ORD-${Date.now()}`,
                date: new Date().toLocaleString(),
                items: [...cart],
                total: total,
                paymentMethod: paymentMethod,
                username: currentUser // Link order to account
            };

            setOrders(prev => [newOrder, ...prev]);
            alert(`Order successful via ${paymentMethod}! Total: ${total.toLocaleString()} ៛. Thank you!`);
            setCart([]);
            setCheckoutStep('cart');
            setIsCartOpen(false);
        }
    };

    const closeCart = () => {
        setIsCartOpen(false);
        setCheckoutStep('cart');
    };

    const handleLogin = ({ username, password }) => {
        // In a real app, you'd send these credentials to a server for verification.
        // For this simulation, we'll just "log in" if username and password are not empty.
        if (username && password) {
            setCurrentUser(username);
            setIsAuthModalOpen(false);
            alert(`Welcome back, ${username}! (Client-side simulation)`);
        } else {
            alert("Please enter both username and password.");
        }
    };

    const handleSignup = ({ username, password }) => {
        // In a real app, you'd send these details to a server to create a new user.
        // For this simulation, we'll just "sign up" and log in the user.
        if (username && password) {
            setCurrentUser(username);
            setIsAuthModalOpen(false);
            alert(`Account created and logged in as ${username}! (Client-side simulation)`);
        } else {
            alert("Please enter both username and password.");
        }
    };

    const handleLogout = () => {
        setCurrentUser(null);
        alert("You have been logged out.");
    };

    const handleAddProduct = (newProd) => {
        setProducts([...products, { ...newProd, id: Date.now() }]);
    };

    const handleDeleteProduct = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    const toggleSystemStatus = () => {
        setSystemStatus(prev => prev === 'Online' ? 'Maintenance' : 'Online');
    };

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className="shop-wrapper">
            <Navbar 
                shopName={shopName} 
                cartCount={cartCount}
                currentUser={currentUser}
                onCartClick={() => setIsCartOpen(true)}
                onAccountClick={() => setIsAuthModalOpen(true)}
                onHistoryClick={() => setView('history')}
                onHomeClick={() => setView('shop')}
                onAdminClick={() => setView('admin')}
                onLogout={handleLogout}
            />
            
            <main className="main-content">
                {view === 'shop' && systemStatus === 'Online' ? (
                    <>
                        <section className="hero">
                            <h1>Welcome to {shopName}</h1>
                            <p>Your premium destination for quality products.</p>
                            <button className="cta-button">Browse Collection</button>
                        </section>

                        <div className="category-filter">
                            <button className="filter-btn active">All Products</button>
                            <button className="filter-btn">New Arrivals</button>
                        </div>

                        <section className="product-grid">
                            {products.map(product => (
                                <ProductCard 
                                    key={product.id} 
                                    product={product} 
                                    onAddToCart={addToCart} 
                                    onProductClick={handleProductClick}
                                />
                            ))}
                        </section>

                        <HelloMessage name={shopName} />
                    </>
                ) : (view === 'history' && (systemStatus === 'Online' || currentUser === 'admin')) ? (
                    <OrderHistory orders={orders} onBack={() => setView('shop')} currentUser={currentUser} />
                ) : view === 'admin' ? (
                    <AdminDashboard 
                        products={products} 
                        systemStatus={systemStatus} 
                        onToggleSystem={toggleSystemStatus}
                        onAddProduct={handleAddProduct}
                        onDeleteProduct={handleDeleteProduct}
                    />
                ) : ( // Maintenance Mode View
                    <div className="maintenance-view" style={{ textAlign: 'center', padding: '100px 20px', background: 'var(--white)', borderRadius: '30px', margin: '50px auto', maxWidth: '600px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                        <h1 style={{ fontSize: '3rem', color: 'var(--accent)' }}>🚧 {systemStatus}</h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>We are currently updating the store. Please check back later!</p>
                    </div>
                )}
            </main>

            <CartSidebar 
                isOpen={isCartOpen} 
                onClose={closeCart} 
                cartItems={cart}
                onUpdateQty={updateQty}
                onRemove={removeFromCart}
                onCheckout={handleCheckoutAction}
                checkoutStep={checkoutStep}
                setCheckoutStep={setCheckoutStep}
            />

            <ProductModal 
                isOpen={isProductModalOpen}
                onClose={() => setIsProductModalOpen(false)}
                product={selectedProduct}
                onAddToCart={addToCart}
            />

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onLogin={handleLogin}
                onSignup={handleSignup}
            />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);