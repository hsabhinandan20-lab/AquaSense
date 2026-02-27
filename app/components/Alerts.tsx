"use client";

import React from 'react';

export const Alerts = () => {
    return (
        <div className="container fade-in">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.025em' }}>Alert Center</h2>

            <div className="flex flex-col gap-4">
                {/* Active Alert */}
                <div className="card" style={{ borderLeft: '4px solid var(--danger)', background: 'rgba(239, 68, 68, 0.05)', borderColor: 'var(--danger)' }}>
                    <div className="flex justify-between items-start m-b-4">
                        <div>
                            <span className="badge badge-high" style={{ marginBottom: '8px', display: 'inline-block', background: 'rgba(239, 68, 68, 0.2)', color: '#FF7D7D' }}>CRITICAL</span>
                            <h4 style={{ fontWeight: 800, color: 'var(--text-main)' }}>Potential Supply Leak</h4>
                        </div>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600 }}>2M AGO</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.5' }}>
                        Continuous flow of <span style={{ color: 'var(--danger)', fontWeight: 700 }}>5.4L/min</span> detected in Main Line for 30m+.
                    </p>
                    <div className="flex gap-2.5">
                        <button className="btn-primary" style={{ flex: 1.5, fontSize: '0.8rem', padding: '0.6rem' }}>Remote Shutoff</button>
                        <button style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)' }}>Dismiss</button>
                    </div>
                </div>

                {/* Recommended Actions */}
                <div className="card">
                    <h4 style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Protocol Steps</h4>
                    <div className="flex flex-col gap-3.5">
                        {[
                            'Inspect kitchen & bathroom fixtures',
                            'Verify external garden supply valve',
                            'Check toilet cistern overflow pipe',
                            'Compare digital meter reading'
                        ].map((step, i) => (
                            <div key={i} className="flex gap-4 items-start">
                                <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500, lineHeight: '1.4' }}>{step}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Report Form */}
                <div className="card">
                    <h4 style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Submit Incident Report</h4>
                    <form className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Issue Category</label>
                            <select style={{ padding: '0.75rem', borderRadius: '12px', border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.03)', outline: 'none', color: 'var(--text-main)', fontSize: '0.85rem' }}>
                                <option>Pipe Leakage (Interior)</option>
                                <option>Supply Disruption</option>
                                <option>Water Quality (Turbidity)</option>
                                <option>Pressure Drop</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Incident Details</label>
                            <textarea placeholder="Briefly describe the observation..." style={{ padding: '0.75rem', borderRadius: '12px', border: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.03)', height: '100px', outline: 'none', color: 'var(--text-main)', fontSize: '0.85rem', resize: 'none' }}></textarea>
                        </div>
                        <button type="button" className="btn-primary" style={{ marginTop: '0.5rem', padding: '0.8rem' }}>File Report</button>
                    </form>
                </div>
            </div>
        </div>
    );
};
