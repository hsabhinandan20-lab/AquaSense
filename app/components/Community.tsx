"use client";

import React from 'react';

export const Community = () => {
    const leaderboard = [
        { rank: 1, name: 'Bejai Heights', score: 98, badge: '💎' },
        { rank: 2, name: 'Kadri Park View', score: 94, badge: '🌟' },
        { rank: 3, name: 'Lighthouse Apt', score: 89, badge: '💧' },
        { rank: 14, name: 'You (Casa Marina)', score: 85, badge: '🌿' },
        { rank: 15, name: 'Surathkal Res.', score: 82, badge: '🧤' }
    ];

    return (
        <div className="container fade-in">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.025em' }}>Leaderboard</h2>

            <div className="flex flex-col gap-4">
                {/* Your Score Hero */}
                <div className="card flex flex-col items-center" style={{ background: 'linear-gradient(135deg, var(--bg-card) 0%, #1e293b 100%)', border: '1px solid var(--secondary-light)', textAlign: 'center', padding: '2rem 1rem' }}>
                    <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                        <svg width="140" height="140" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                            <circle cx="60" cy="60" r="54" fill="none" stroke="var(--secondary)" strokeWidth="8" strokeDasharray="339" strokeDashoffset="51" strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
                        </svg>
                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>85</h3>
                            <p style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--secondary)', letterSpacing: '0.1em' }}>SCORE</p>
                        </div>
                    </div>
                    <h4 style={{ fontWeight: 800, fontSize: '1.1rem' }}>Water Guardian III</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem', fontWeight: 500 }}>Top 12% in Mangalore Central</p>
                </div>

                {/* Achievements Section */}
                <div className="card">
                    <h4 style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Collection</h4>
                    <div className="flex justify-between">
                        {[
                            { icon: '🌿', label: 'Eco Saver' },
                            { icon: '💧', label: 'Hydro Pro' },
                            { icon: '🛡️', label: 'Leak Guard' },
                            { icon: '🤝', label: 'Helper' }
                        ].map((b, i) => (
                            <div key={i} className="flex flex-col items-center gap-2">
                                <div style={{ width: '56px', height: '56px', background: 'rgba(255,255,255,0.03)', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', border: '1px solid var(--border-subtle)' }}>
                                    {b.icon}
                                </div>
                                <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{b.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Leaderboard */}
                <div className="card">
                    <h4 style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Regional Standings</h4>
                    <div className="flex flex-col gap-2.5">
                        {leaderboard.map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3.5" style={{
                                background: item.name.includes('You') ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.02)',
                                borderRadius: '12px',
                                border: item.name.includes('You') ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid var(--border-subtle)'
                            }}>
                                <div className="flex items-center gap-4">
                                    <span style={{ width: '24px', fontWeight: 800, color: item.rank <= 3 ? 'var(--primary)' : 'var(--text-muted)', fontSize: '0.85rem' }}>{item.rank}</span>
                                    <div>
                                        <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{item.name} {item.badge}</p>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '0.9rem' }}>{item.score}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button style={{ width: '100%', marginTop: '1.25rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.025em' }}>FULL RANKINGS →</button>
                </div>
            </div>
        </div>
    );
};
