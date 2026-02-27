"use client";

import React from 'react';

const CircularProgress = ({ percentage, color = 'var(--primary)' }: { percentage: number, color?: string }) => {
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center" style={{ position: 'relative', width: '160px', height: '160px' }}>
            <svg width="160" height="160" viewBox="0 0 160 160">
                <circle
                    cx="80" cy="80" r={radius}
                    fill="transparent"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="12"
                />
                <circle
                    cx="80" cy="80" r={radius}
                    fill="transparent"
                    stroke={color}
                    strokeWidth="12"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
                    transform="rotate(-90 80 80)"
                />
            </svg>
            <div style={{ position: 'absolute', textAlign: 'center' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800, display: 'block', color: 'var(--text-main)' }}>{percentage}%</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Tank Level</span>
            </div>
        </div>
    );
};

const UsageChart = () => (
    <div style={{ height: '100px', display: 'flex', alignItems: 'flex-end', gap: '8px', padding: '10px 0' }}>
        {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <div key={i} style={{
                flex: 1,
                height: `${h}%`,
                background: i === 6 ? 'var(--primary)' : 'rgba(59, 130, 246, 0.2)',
                borderRadius: '6px',
                transition: 'height 0.3s ease'
            }}></div>
        ))}
    </div>
);

export const Dashboard = () => {
    return (
        <div className="container fade-in">
            {/* Alert Banner */}
            <div className="card m-b-4" style={{ background: 'var(--primary-light)', border: '1px solid rgba(59, 130, 246, 0.3)', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '1.5rem' }}>✨</span>
                <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 700 }}>Smart Insight</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Abnormal usage in Kitchen. Potential leak? <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Check now</span></p>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {/* Main Stats Card */}
                <div className="card flex items-center justify-between" style={{ background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(30, 41, 59, 0.5) 100%)' }}>
                    <CircularProgress percentage={72} />
                    <div className="flex flex-col gap-3" style={{ flex: 1, marginLeft: '1.5rem' }}>
                        <div>
                            <span className="badge badge-low" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)' }}>Safe Operations</span>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.5rem', color: 'var(--text-main)' }}>850 L</h3>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>DAILY CONSUMPTION</p>
                        </div>
                        <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                            <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)' }}>12 Days</p>
                            <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Est. Remaining</p>
                        </div>
                    </div>
                </div>

                {/* Weekly Trend Card */}
                <div className="card">
                    <div className="flex justify-between items-center m-b-4">
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>Weekly Trend</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600 }}>↓ 4% vs last week</span>
                    </div>
                    <UsageChart />
                    <div className="flex justify-between" style={{ padding: '0 4px' }}>
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => (
                            <span key={d} style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700 }}>{d}</span>
                        ))}
                    </div>
                </div>

                {/* Quick Actions Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                    {[
                        { label: 'Ward Map', icon: '🗺️' },
                        { label: 'Insights', icon: '📈' },
                        { label: 'Score', icon: '🏆' },
                        { label: 'Report Leak', icon: '🚨' }
                    ].map((action) => (
                        <button key={action.label} className="card flex flex-col items-center gap-2" style={{ padding: '1.5rem 1rem', background: 'rgba(255,255,255,0.02)' }}>
                            <span style={{ fontSize: '1.5rem' }}>{action.icon}</span>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-main)' }}>{action.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
