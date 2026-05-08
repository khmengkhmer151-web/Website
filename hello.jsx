const { useState, useEffect } = React;

const HelloMessage = ({ name }) => {
    return (
        <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f0f4ff', borderRadius: '15px', margin: '2rem 0' }}>
            <h2 style={{ color: '#4f46e5' }}>Special Offer for Today!</h2>
            <p>Welcome to <strong>{name}</strong>. Enjoy exclusive deals on our premium collection.</p>
        </div>
    );
};

const Navbar = ({ cartCount, onCartClick, shopName, currentUser, onAccountClick, onLogout, onHistoryClick, onHomeClick, onAdminClick }) => (
    <header className="header">
        <div className="logo" onClick={onHomeClick} style={{ cursor: 'pointer' }}>{shopName}</div>
        <nav>
            <ul className="nav-links">
                <li><a href="#" onClick={(e) => { e.preventDefault(); onHomeClick(); }}>Home</a></li>
                <li><a href="#">Products</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); onHistoryClick(); }}>History</a></li>
                {currentUser === 'admin' && <li><a href="#" onClick={(e) => { e.preventDefault(); onAdminClick(); }} style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Admin Control</a></li>}
            </ul>
        </nav>
        <div className="nav-right">
            <div className="cart-icon" onClick={onCartClick}>
                🛒 <span id="cart-count">{cartCount}</span>
            </div>
            {currentUser ? (
                <div className="user-menu">
                    <span className="welcome-msg">Hi, {currentUser}!</span>
                    <button className="nav-btn btn-logout" onClick={onLogout}>Logout</button>
                </div>
            ) : (
                <button className="nav-btn btn-signup" onClick={onAccountClick}>Account</button>
            )}
        </div>
    </header>
);

const AdminDashboard = ({ products, systemStatus, onToggleSystem, onAddProduct, onDeleteProduct }) => {
    const [newProd, setNewProd] = useState({ name: '', price: 0, category: 'General', stock: 10, image: 'https://via.placeholder.com/150' });

    return (
        <div className="admin-container" style={{ padding: '2rem 5%' }}>
            <section style={{ background: '#fff', padding: '20px', borderRadius: '15px', marginBottom: '20px' }}>
                <h2>System Control</h2>
                <p>Current Status: <strong>{systemStatus}</strong></p>
                <button className="nav-btn btn-signup" onClick={onToggleSystem}>Toggle System Status</button>
            </section>

            <section style={{ background: '#fff', padding: '20px', borderRadius: '15px' }}>
                <h2>Product Control</h2>
                <div style={{ display: 'grid', gap: '10px', marginBottom: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
                    <input type="text" placeholder="Name" onChange={e => setNewProd({...newProd, name: e.target.value})} />
                    <input type="number" placeholder="Price" onChange={e => setNewProd({...newProd, price: parseInt(e.target.value)})} />
                    <button className="nav-btn btn-signup" onClick={() => onAddProduct(newProd)}>Add Product</button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px 0' }}>{p.name}</td>
                                <td>{p.price} ៛</td>
                                <td>{p.stock}</td>
                                <td>
                                    <button 
                                        style={{ background: '#fee2e2', color: '#ef4444', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}
                                        onClick={() => onDeleteProduct(p.id)}
                                    >Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
};

const OrderHistory = ({ orders, onBack, currentUser }) => {
    // Filter orders to only show those belonging to the current account
    const userOrders = orders.filter(order => order.username === currentUser);

    return (
        <div className="order-history-container" style={{ padding: '2rem 5%', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Your Order History {currentUser && `(${currentUser})`}</h2>
                <button className="nav-btn btn-secondary" onClick={onBack}>Back to Shop</button>
            </div>
            {userOrders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: '#fff', borderRadius: '20px' }}>
                    <p>{currentUser ? "You haven't placed any orders yet." : "Please login to see your order history."}</p>
                </div>
            ) : (
                userOrders.map(order => (
                    <div key={order.id} className="order-card" style={{ background: '#fff', padding: '1.5rem', borderRadius: '20px', marginBottom: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
                            <div>
                                <strong style={{ display: 'block' }}>Order ID: {order.id}</strong>
                                <small style={{ color: '#666' }}>{order.date} • {order.paymentMethod.toUpperCase()}</small>
                            </div>
                            <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#4f46e5' }}>{order.total.toLocaleString()} ៛</span>
                        </div>
                        <div className="order-items-mini">
                            {order.items.map(item => (
                                <div key={item.id} style={{ fontSize: '0.9rem', color: '#444' }}>
                                    {item.quantity}x {item.name}
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

const ProductModal = ({ isOpen, onClose, product, onAddToCart }) => {
    if (!product) return null;
    return (
        <>
            <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <div className={`product-modal ${isOpen ? 'active' : ''}`}>
                <button className="close-btn" onClick={onClose}>✕</button>
                <div className="modal-grid">
                    <div className="modal-img-container">
                        <img src={product.image} alt={product.name} />
                    </div>
                    <div className="modal-info" style={{ textAlign: 'left' }}>
                        <span className="category-badge">{product.category}</span>
                        <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{product.name}</h2>
                        <p className="modal-price" style={{ fontSize: '1.8rem' }}>{product.price.toLocaleString()} ៛</p>
                        <p className="modal-description">{product.description}</p>
                        <div style={{ marginTop: '2rem' }}>
                            <p className={`stock-info ${product.stock < 5 ? 'low-stock' : ''}`}>
                                {product.stock < 5 ? `🔥 Only ${product.stock} left in stock!` : '✅ Item is in Stock'}
                            </p>
                            <button className="add-to-cart" onClick={() => { onAddToCart(product); onClose(); }}>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

const ProductCard = ({ product, onAddToCart, onProductClick }) => (
    <div className="product-card">
        <div onClick={() => onProductClick(product)} style={{ cursor: 'pointer' }}>
            <span className="category-badge">{product.category}</span>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
        </div>
        <p className="product-description">{product.description}</p>
        <p className="modal-price">{product.price.toLocaleString()} ៛</p>
        <p className={`stock-info ${product.stock < 5 ? 'low-stock' : ''}`}>
            {product.stock < 5 ? `Low Stock: ${product.stock} left` : 'In Stock'}
        </p>
        <button className="add-to-cart" onClick={() => onAddToCart(product)}>
            Add to Cart
        </button>
    </div>
);

const CartSidebar = ({ isOpen, onClose, cartItems, onUpdateQty, onRemove, onCheckout, checkoutStep, setCheckoutStep }) => {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const [paymentMethod, setPaymentMethod] = useState('khqr');
    const [isQrClosed, setIsQrClosed] = useState(false);

    // Reset internal states when the sidebar is closed
    useEffect(() => {
        if (!isOpen) {
            setIsQrClosed(false);
        }
    }, [isOpen]);

    return (
        <>
            <div className={`cart-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
                <div className="sidebar-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2>{checkoutStep === 'cart' ? 'Shopping Cart' : 'Payment Method'}</h2>
                    <button id="close-cart" onClick={onClose}>✕</button>
                </div>

                {checkoutStep === 'cart' ? (
                    <div id="cart-items">
                        {cartItems.length === 0 ? (
                            <p className="empty-cart-msg">Your cart is empty.</p>
                        ) : (
                            cartItems.map(item => (
                                <div key={item.id} className="cart-item reveal">
                                    <img src={item.image} alt={item.name} />
                                    <div className="cart-item-info">
                                        <h4>{item.name}</h4>
                                    <p>{item.price.toLocaleString()} ៛ x {item.quantity}</p>
                                        <div className="qty-controls">
                                            <button className="qty-btn" onClick={() => onUpdateQty(item.id, -1)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button className="qty-btn" onClick={() => onUpdateQty(item.id, 1)}>+</button>
                                        </div>
                                    </div>
                                    <button className="remove-btn" onClick={() => onRemove(item.id)}>🗑️</button>
                                </div>
                            ))
                        )}
                    </div>
                ) : (
                    <div className="payment-view">
                        <div className="payment-methods">
                            <div 
                                className={`payment-option ${paymentMethod === 'khqr' ? 'active' : ''}`}
                                onClick={() => { setPaymentMethod('khqr'); setIsQrClosed(false); }}
                            >
                                🇰🇭 KHQR
                            </div>
                            <div 
                                className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`}
                                onClick={() => { setPaymentMethod('card'); setIsQrClosed(false); }}
                            >
                                💳 Card
                            </div>
                        </div>

                        {paymentMethod === 'KHQR' ? (
                            <div className="KHQR-container">
                                {!isQrClosed ? (
                                    <>
                                        <p>Scan to pay with any mobile banking app</p>
                                        <div className="qr-placeholder">
                                            <img 
                                                src="https://via.placeholder.com/200?text=KHQR+Code" 
                                                alt="My KHQR Code" 
                                                style={{ width: '100%', height: 'auto', display: 'block' }} 
                                                onError={(e) => { e.target.src = 'https://via.placeholder.com/200?text=QR+Not+Found'; console.error('Image failed to load. Check the filename.'); }}
                                            />
                                            <div className="khqr-logo-brand">Bakong</div>
                                        </div>
                                        <button className="nav-btn btn-secondary" style={{ marginTop: '1rem', width: '100%' }} onClick={() => setIsQrClosed(true)}>
                                            Confirm Scan & Close QR
                                        </button>
                                    </>
                                ) : (
                                    <div style={{ padding: '1.5rem', textAlign: 'center' }}>
                                        <p style={{ color: '#059669', fontWeight: '700', fontSize: '1.1rem' }}>✅ QR Code Closed</p>
                                        <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Scan confirmed. You can now finalize your payment.</p>
                                        <button className="nav-btn btn-login" style={{ marginTop: '0.5rem' }} onClick={() => setIsQrClosed(false)}>Show QR Again</button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="visa-details active">
                                <input type="text" placeholder="Card Number" />
                                <div className="card-row">
                                    <input type="text" placeholder="MM/YY" />
                                    <input type="text" placeholder="CVC" />
                                </div>
                            </div>
                        )}
                        <button className="btn-secondary" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setCheckoutStep('cart')}>
                            ← Back to Cart
                        </button>
                    </div>
                )}

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="total-row">
                            <span>Total:</span>
                            <span>{total.toLocaleString()} ៛</span>
                        </div>
                        <button 
                            className="checkout-btn" 
                            onClick={() => { 
                                if (checkoutStep === 'payment') {
                                    setIsQrClosed(true); // Close QR visually immediately
                                    // Timeout allows the UI to update before the blocking 'alert' in java.js
                                    setTimeout(() => onCheckout(paymentMethod), 50);
                                } else {
                                    onCheckout(paymentMethod);
                                }
                            }}
                            disabled={checkoutStep === 'payment' && paymentMethod === 'khqr' && !isQrClosed}
                            style={{ opacity: (checkoutStep === 'payment' && paymentMethod === 'khqr' && !isQrClosed) ? 0.5 : 1 }}
                        >
                            {checkoutStep === 'cart' ? 'Proceed to Checkout' : `Pay ${total.toLocaleString()} ៛ Now`}
                        </button>
                    </div>
                )}
            </aside>
        </>
    );
};
const AuthModal = ({ isOpen, onClose, onLogin, onSignup }) => {
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    if (!isOpen) return null;
    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLoginMode) {
            onLogin({ username, password });
        } else {
            onSignup({ username, password });
        }
        // Clear form fields after submission attempt
        setUsername('Rakk');
        setPassword('123456789');
    };
    return (
        <div className={`auth-modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}>
            <div className="auth-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-modal-btn" onClick={onClose}>✕</button>
                <h2>{isLoginMode ? 'Login' : 'Sign Up'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username:</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="auth-submit-btn">
                        {isLoginMode ? 'Login' : 'Sign Up'}
                    </button>
                </form>
                <p className="toggle-auth-mode">
                    {isLoginMode ? "Don't have an account?" : "Already have an account?"}{' '}
                    <span onClick={() => setIsLoginMode(!isLoginMode)}>
                        {isLoginMode ? 'Sign Up' : 'Login'}
                    </span>
                </p>
            </div>
        </div>
    );
};