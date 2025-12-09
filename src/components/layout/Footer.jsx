import React from 'react';

export default function Footer() {
    return (
        <footer style={{
            background: '#1e293b',
            color: 'white',
            padding: '40px 20px',
            textAlign: 'center',
            marginTop: 'auto'
        }}>
            <div style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>CareerDiag</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>あなたの可能性を見つける場所</p>
            </div>
            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>
                &copy; {new Date().getFullYear()} CareerDiag. All rights reserved.
            </div>
        </footer>
    );
}
