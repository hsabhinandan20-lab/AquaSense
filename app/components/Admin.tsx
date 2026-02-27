"use client";

import React from 'react';

export const Admin = () => {
    return (
        <div className="fade-in" style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto', background: 'var(--bg-main)', minHeight: '100vh' }}>
            <div className="flex justify-between items-center m-b-4">
                <div>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--text-main)' }}>Municipal Intelligence</h1>
                    <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Mangalore City Water Authority Dashboard</p>
                </div>
                <div className="flex gap-3">
                    <button className="card" style={{ padding: '0.6rem 1.25rem', background: 'rgba(255,255,255,0.03)', fontSize: '0.85rem', fontWeight: 700 }}>Export CSV</button>
                    <button className="btn-primary" style={{ fontSize: '0.85rem', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)' }}>Live Monitoring</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
                {[
                    { label: 'Total City Supply', val: '4.2 MLD', trend: '↑ 2%', color: 'var(--primary)' },
                    { label: 'Avg HH Consumption', val: '142 L/d', trend: '↓ 5%', color: 'var(--secondary)' },
                    { label: 'Critical Zones', val: '12 Wards', trend: '! Level 4', color: 'var(--danger)' },
                    { label: 'Sustainability Index', val: '78/100', trend: '↗ 3%', color: 'var(--primary)' }
                ].map((s, i) => (
                    <div key={i} className="card" style={{ background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(30, 41, 59, 0.4) 100%)' }}>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</p>
                        <div className="flex items-end gap-2" style={{ marginTop: '0.75rem' }}>
                            <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)' }}>{s.val}</h3>
                            <span style={{ fontSize: '0.85rem', color: s.color, fontWeight: 700, marginBottom: '4px', background: 'rgba(255,255,255,0.03)', padding: '2px 8px', borderRadius: '4px' }}>{s.trend}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h4 style={{ fontWeight: 800, marginBottom: '2rem', fontSize: '1rem', letterSpacing: '-0.02em' }}>Consumption Distribution by Ward</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {[
                            { name: 'Bejai', val: 92, color: 'var(--danger)' },
                            { name: 'Surathkal', val: 75, color: 'var(--warning)' },
                            { name: 'Kadri', val: 58, color: 'var(--primary)' },
                            { name: 'Valencia', val: 42, color: 'var(--secondary)' },
                            { name: 'Kankanady', val: 31, color: 'var(--secondary)' }
                        ].map((ward, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-center" style={{ marginBottom: '10px' }}>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{ward.name}</span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: ward.color }}>{ward.val}% Stress</span>
                                </div>
                                <div style={{ height: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '5px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.02)' }}>
                                    <div style={{ width: `${ward.val}%`, height: '100%', background: ward.color, borderRadius: '5px', transition: 'width 1s ease' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ fontWeight: 800, marginBottom: '1.5rem', fontSize: '1rem', letterSpacing: '-0.02em' }}>Critical Alert Stack</h4>
                    <div className="flex flex-col gap-3">
                        {[
                            { zone: 'Surathkal North', reason: 'Reservoir Low', status: 'CRITICAL', color: 'var(--danger)' },
                            { zone: 'Valencia Sector 2', reason: 'Large Scale Leak', status: 'WARNING', color: 'var(--warning)' },
                            { zone: 'Bejai Cross Road', reason: 'Pressure Anomaly', status: 'WARNING', color: 'var(--warning)' }
                        ].map((z, i) => (
                            <div key={i} className="flex items-start gap-4 p-4" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: z.color, marginTop: '6px', boxShadow: `0 0 8px ${z.color}` }}></div>
                                <div>
                                    <h5 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-main)' }}>{z.zone}</h5>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500, marginTop: '2px' }}>{z.reason}</p>
                                </div>
                                <div style={{ marginLeft: 'auto', fontSize: '0.65rem', fontWeight: 800, color: z.color }}>{z.status}</div>
                            </div>
                        ))}
                    </div>
                    <button className="btn-primary" style={{ width: '100%', marginTop: 'auto', padding: '1rem' }}>Initiative Response Protocol</button>
                </div>
            </div>
        </div>
    );
};
