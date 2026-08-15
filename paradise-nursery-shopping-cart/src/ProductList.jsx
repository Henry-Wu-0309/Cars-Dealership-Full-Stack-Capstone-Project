import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const plantsArray = [
    {
        category: "Air Purifying Plants",
        plants: [
            {
                name: "Snake Plant",
                image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?w=500&auto=format&fit=crop&q=60",
                description: "Produces oxygen at night and removes toxins from indoor air.",
                cost: "$15"
            },
            {
                name: "Spider Plant",
                image: "https://images.unsplash.com/photo-1572688484437-31820e394186?w=500&auto=format&fit=crop&q=60",
                description: "Filters formaldehyde and xylene from living spaces effortlessly.",
                cost: "$12"
            },
            {
                name: "Peace Lily",
                image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?w=500&auto=format&fit=crop&q=60",
                description: "Elegant white blooms that dramatically improve indoor air quality.",
                cost: "$18"
            }
        ]
    },
    {
        category: "Aromatic & Fragrant Plants",
        plants: [
            {
                name: "Lavender",
                image: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?w=500&auto=format&fit=crop&q=60",
                description: "Calming natural fragrance that relieves stress and aids sleep.",
                cost: "$20"
            },
            {
                name: "Jasmine",
                image: "https://images.unsplash.com/photo-1592729961255-cc3a44699780?w=500&auto=format&fit=crop&q=60",
                description: "Sweet, enchanting floral scent that brightens any room.",
                cost: "$18"
            },
            {
                name: "Rosemary",
                image: "https://images.unsplash.com/photo-1515586000433-a5bc1d3b3f15?w=500&auto=format&fit=crop&q=60",
                description: "Pleasant pine aroma with culinary and memory-boosting uses.",
                cost: "$14"
            }
        ]
    },
    {
        category: "Medicinal Plants",
        plants: [
            {
                name: "Aloe Vera",
                image: "https://images.unsplash.com/photo-1567689595568-18c7e6c0c213?w=500&auto=format&fit=crop&q=60",
                description: "Soothing gel inside leaves heals burns and nourishes skin.",
                cost: "$14"
            },
            {
                name: "Peppermint",
                image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=500&auto=format&fit=crop&q=60",
                description: "Refreshing herb used for digestive comfort and natural tea.",
                cost: "$10"
            },
            {
                name: "Chamomile",
                image: "https://images.unsplash.com/photo-1516054575922-f0b8eeadec1a?w=500&auto=format&fit=crop&q=60",
                description: "Gentle flowers used for brewing relaxing teas and soothing remedies.",
                cost: "$12"
            }
        ]
    },
    {
        category: "Low Maintenance Plants",
        plants: [
            {
                name: "ZZ Plant",
                image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=500&auto=format&fit=crop&q=60",
                description: "Thrives in low light conditions with minimal watering needs.",
                cost: "$22"
            },
            {
                name: "Pothos",
                image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=500&auto=format&fit=crop&q=60",
                description: "Fast-growing vine that tolerates neglect and varying light levels.",
                cost: "$13"
            }
        ]
    }
];

function ProductList({ onReturnHome }) {
    const [showCart, setShowCart] = useState(false);
    const dispatch = useDispatch();
    const cart = useSelector(state => state.cart.items);

    // Calculate total number of items in the cart
    const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    return (
        <div className="product-page">
            {/* Navigation Bar */}
            <header className="navbar">
                <div className="navbar-brand" onClick={() => { setShowCart(false); if (onReturnHome) onReturnHome(); }}>
                    <span className="navbar-logo">🌿</span>
                    <div>
                        <h1 className="navbar-title">Paradise Nursery</h1>
                        <p className="navbar-tagline">Where Green Meets Serenity</p>
                    </div>
                </div>

                <div className="navbar-links">
                    <button className="nav-link-btn" onClick={() => setShowCart(false)}>
                        Plants
                    </button>
                    <div className="cart-icon-container" onClick={() => setShowCart(true)}>
                        <span className="cart-svg-icon">🛒</span>
                        {totalCartItems > 0 && (
                            <span className="cart-count-badge">{totalCartItems}</span>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            {!showCart ? (
                <main className="product-list-container">
                    {plantsArray.map((categoryGroup, index) => (
                        <section key={index} className="category-section">
                            <h2 className="category-title">{categoryGroup.category}</h2>
                            <div className="plants-grid">
                                {categoryGroup.plants.map((plant, pIndex) => {
                                    const isAdded = cart.some(item => item.name === plant.name);
                                    return (
                                        <div key={pIndex} className="plant-card">
                                            <div className="plant-image-wrapper">
                                                <img src={plant.image} alt={plant.name} className="plant-image" />
                                            </div>
                                            <div className="plant-info">
                                                <h3 className="plant-name">{plant.name}</h3>
                                                <p className="plant-description">{plant.description}</p>
                                                <p className="plant-cost">{plant.cost}</p>
                                                <button
                                                    className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                                                    disabled={isAdded}
                                                    onClick={() => handleAddToCart(plant)}
                                                >
                                                    {isAdded ? 'Added to Cart' : 'Add to Cart'}
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    ))}
                </main>
            ) : (
                <CartItem onContinueShopping={() => setShowCart(false)} />
            )}
        </div>
    );
}

export default ProductList;