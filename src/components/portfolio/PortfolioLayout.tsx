import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const PortfolioLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="portfolio-shell min-h-screen bg-[#050814]">
            <Navbar />
            {children}
            <Footer />
        </div>
    );
};

export default PortfolioLayout;

