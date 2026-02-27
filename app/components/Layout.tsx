"use client";

import React from 'react';

const Header = () => (
    <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'var(--bg-header)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '0.75rem 1rem'
    }}>
        <div className="flex items-center justify-between container" style={{ padding: 0 }}>
            <div className="flex items-center gap-2">
                <img src="/logo.png" alt="AquaSense Logo" style={{ height: '32px', filter: 'brightness(1.2)' }} />
                <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary)', letterSpacing: '-0.025em' }}>AquaSense</span>
            </div>
            <div className="badge badge-low" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>Mangalore</div>
        </div>
    </header>
);

const BottomNav = ({ currentView, setView }: { currentView: string, setView: (v: string) => void }) => {
    const navItems = [
        { id: 'home', label: 'Home', icon: '🏠' },
        { id: 'insights', label: 'Insights', icon: '📊' },
        { id: 'map', label: 'Map', icon: '🗺️' },
        { id: 'community', label: 'Community', icon: '👥' },
        { id: 'alerts', label: 'Alerts', icon: '🔔' }
    ];

    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'var(--bg-card)',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-around',
            padding: '0.75rem 0.5rem',
            paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))',
            zIndex: 100
        }}>
            {navItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => setView(item.id)}
                    className="flex flex-col items-center gap-1.5"
                    style={{
                        color: currentView === item.id ? 'var(--primary)' : 'var(--text-secondary)',
                        transition: 'all 0.3s ease',
                        transform: currentView === item.id ? 'translateY(-2px)' : 'none'
                    }}
                >
                    <span style={{ fontSize: '1.25rem', opacity: currentView === item.id ? 1 : 0.7 }}>{item.icon}</span>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, opacity: currentView === item.id ? 1 : 0.8 }}>{item.label}</span>
                    {currentView === item.id && (
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--primary)', marginTop: '2px' }}></div>
                    )}
                </button>
            ))}
        </nav>
    );
};

export const Layout = ({ children, currentView, setView }: { children: React.ReactNode, currentView: string, setView: (v: string) => void }) => {
    return (
        <div className="flex flex-col min-h-screen" style={{ background: 'var(--bg-main)', color: 'var(--text-main)' }}>
            <Header />
            <main className="flex-1">
                {children}
            </main>
            <BottomNav currentView={currentView} setView={setView} />
        </div>
    );
};
