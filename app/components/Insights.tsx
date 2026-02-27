"use client";

import React from 'react';

const TrendChart = () => (
    <div style={{ height: '150px', display: 'flex', alignItems: 'flex-end', gap: '4px', padding: '20px 0' }}>
        {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{
                flex: 1,
                height: `${30 + Math.random() * 60}%`,
                background: i > 25 ? 'var(--danger)' : 'var(--primary)',
                opacity: i === 29 ? 1 : 0.4,
                borderRadius: '2px'
            }}></div>
        ))}
    </div>
);

export const Insights = () => {
    return (
        <div className="container fade-in">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.025em' }}>Analytics</h2>

            <div className="flex flex-col gap-4">
                {/* Trend Card */}
                <div className="card">
                    <div className="flex justify-between items-center m-b-4">
                        <h4 style={{ fontWeight: 700, fontSize: '0.9rem' }}>30-Day Trend</h4>
                        <span className="badge badge-high" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}>Anomalous Spike</span>
                    </div>
                    <TrendChart />
                    <div className="flex justify-between" style={{ marginTop: '0.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600 }}>FEB 01</span>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600 }}>FEB 15</span>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600 }}>TODAY</span>
                    </div>
                </div>

                {/* AI Prediction Card */}
                <div className="card" style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', border: 'none' }}>
                    <div className="flex items-center gap-2 m-b-4">
                        <span style={{ fontSize: '1.1rem' }}>🤖</span>
                        <h4 style={{ fontWeight: 800, color: 'white', fontSize: '0.9rem' }}>Predictive Engine</h4>
                    </div>
                    <div className="flex justify-between items-end">
                        <div>
                            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600, textTransform: 'uppercase' }}>Predicted Shortage</p>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white' }}>March 12</h3>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600, textTransform: 'uppercase' }}>Confidence</p>
                            <h4 style={{ fontWeight: 800, color: 'white' }}>94%</h4>
                        </div>
                    </div>
                </div>

                {/* Comparison Card */}
                <div className="card">
                    <h4 style={{ fontWeight: 700, marginBottom: '1.5rem', fontSize: '0.9rem' }}>Efficiency Gap</h4>
                    <div className="flex items-center justify-between m-b-4">
                        <div>
                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 700, marginBottom: '4px' }}>CURRENT MONTH</p>
                            <h4 style={{ fontWeight: 800, fontSize: '1.1rem' }}>24,500 L</h4>
                        </div>
                        <div style={{ color: 'var(--danger)', fontWeight: 800, background: 'rgba(239,68,68,0.1)', padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem' }}>
                            +18% ↗
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 700, marginBottom: '4px' }}>BASELINE AVG</p>
                            <h4 style={{ fontWeight: 800, fontSize: '1.1rem' }}>20,700 L</h4>
                        </div>
                    </div>
                    <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: '70%', height: '100%', background: 'var(--primary)', borderRadius: '3px' }}></div>
                    </div>
                </div>

                {/* Suggested Actions */}
                <div className="card">
                    <h4 style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Smart Recommendations</h4>
                    <div className="flex flex-col gap-2.5">
                        {[
                            { icon: '🚿', text: 'Reduce shower time by 2m', save: '40L' },
                            { icon: '🚰', text: 'Seal bathroom tap leak', save: '15L' },
                            { icon: '🧺', text: 'Laundry load optimization', save: '60L' }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3.5" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                                <div className="flex items-center gap-3">
                                    <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>{item.text}</span>
                                </div>
                                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--secondary)' }}>-{item.save}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
