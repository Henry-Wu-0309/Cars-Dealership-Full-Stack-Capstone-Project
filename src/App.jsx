import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
    const [showProductList, setShowProductList] = useState(false);

    return (
        <div className="app-root">
            {!showProductList ? (
                <div className="landing-page-container">
                    <div className="landing-overlay"></div>
                    <div className="landing-content">
                        <div className="landing-hero">
                            <h1 className="landing-title">Paradise Nursery</h1>
                            <div className="divider"></div>
                            <p className="landing-subtitle">Where Green Meets Serenity</p>
                            <button
                                className="get-started-btn"
                                onClick={() => setShowProductList(true)}
                            >
                                Get Started
                            </button>
                        </div>
                        <div className="landing-about">
                            <AboutUs />
                        </div>
                    </div>
                </div>
            ) : (
                <ProductList onReturnHome={() => setShowProductList(false)} />
            )}
        </div>
    );
}

export default App;