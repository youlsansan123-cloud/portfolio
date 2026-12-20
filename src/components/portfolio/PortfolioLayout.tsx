import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import CommandPalette from './CommandPalette';

const PortfolioLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="portfolio-shell min-h-screen bg-[#050814]">
            <ScrollProgress />
            <Navbar />
            {children}
            <Footer />
            <CommandPalette />
        </div>
    );
};

export default PortfolioLayout;

