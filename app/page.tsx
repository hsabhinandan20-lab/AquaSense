"use client";

import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Insights } from './components/Insights';
import { WardMap } from './components/WardMap';
import { Community } from './components/Community';
import { Alerts } from './components/Alerts';
import { Admin } from './components/Admin';

export default function Home() {
  const [currentView, setView] = useState('home');

  const renderView = () => {
    switch (currentView) {
      case 'home': return <Dashboard />;
      case 'insights': return <Insights />;
      case 'map': return <WardMap />;
      case 'community': return <Community />;
      case 'alerts': return <Alerts />;
      case 'admin': return <Admin />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setView}>
      <div style={{ paddingBottom: '2rem' }}>
        {renderView()}

        {/* Helper button for the user to see the Desktop Admin view in this demo */}
        {currentView !== 'admin' && (
          <div className="container" style={{ marginTop: '2rem', textAlign: 'center' }}>
            <button
              onClick={() => setView('admin')}
              style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'underline' }}
            >
              Demo: Switch to Desktop Government Dashboard
            </button>
          </div>
        )}

        {currentView === 'admin' && (
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button
              onClick={() => setView('home')}
              style={{ color: 'var(--primary)', fontWeight: 600 }}
            >
              Back to Mobile App
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
