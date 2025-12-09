import React from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children, onNavigate }) {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            paddingTop: '70px' // Header height
        }}>
            <Header onNavigate={onNavigate} />
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {children}
            </main>
            <Footer />
        </div>
    );
}
