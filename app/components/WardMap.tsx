"use client";

import React, { useState, useEffect, useRef } from 'react';

const WardMapComponent = ({ onWardClick, selectedWard }: { onWardClick: (w: string) => void, selectedWard: string | null }) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const leafletMap = useRef<any>(null);
    const markersLayer = useRef<any>(null);
    const [isClient, setIsClient] = useState(false);

    const wards = [
        { id: 'Bejai', name: 'Bejai', risk: 'high', lat: 12.8906, lng: 74.8402 },
        { id: 'Kadri', name: 'Kadri', risk: 'low', lat: 12.8756, lng: 74.8560 },
        { id: 'Surathkal', name: 'Surathkal', risk: 'moderate', lat: 13.0100, lng: 74.7943 },
        { id: 'Valencia', name: 'Valencia', risk: 'low', lat: 12.8580, lng: 74.8450 }
    ];

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (!isClient || !mapRef.current || leafletMap.current) return;

        // Dynamic import Leaflet to avoid SSR "window is not defined"
        const initMap = async () => {
            const L = (await import('leaflet')).default;

            if (!leafletMap.current) {
                leafletMap.current = L.map(mapRef.current!, {
                    center: [12.9141, 74.8560],
                    zoom: 12,
                    zoomControl: false,
                    attributionControl: false
                });

                L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                    maxZoom: 19
                }).addTo(leafletMap.current);

                markersLayer.current = L.layerGroup().addTo(leafletMap.current);
            }

            renderMarkers(L);
        };

        const renderMarkers = (L: any) => {
            if (!markersLayer.current) return;
            markersLayer.current.clearLayers();

            wards.forEach(ward => {
                const isActive = selectedWard === ward.id;
                const color = ward.risk === 'high' ? '#EF4444' : ward.risk === 'moderate' ? '#F59E0B' : '#10B981';

                const circle = L.circleMarker([ward.lat, ward.lng], {
                    radius: isActive ? 12 : 8,
                    fillColor: color,
                    color: isActive ? '#FFFFFF' : color,
                    weight: isActive ? 3 : 1,
                    opacity: 1,
                    fillOpacity: 0.6,
                }).addTo(markersLayer.current!);

                circle.on('click', () => onWardClick(ward.id));

                circle.bindTooltip(ward.name, {
                    permanent: true,
                    direction: 'top',
                    className: 'ward-label',
                    offset: [0, -10]
                });
            });

            if (selectedWard) {
                const ward = wards.find(w => w.id === selectedWard);
                if (ward && leafletMap.current) {
                    leafletMap.current.setView([ward.lat, ward.lng], 14, { animate: true });
                }
            } else if (leafletMap.current) {
                leafletMap.current.setView([12.9141, 74.8560], 12, { animate: true });
            }
        };

        initMap();

        return () => {
            if (leafletMap.current) {
                // We don't remove here to avoid re-init cycle issues with dynamic import
                // but usually good practice. 
            }
        };
    }, [isClient, selectedWard, onWardClick]);

    if (!isClient) return <div style={{ height: '320px', background: '#1E293B', borderRadius: 'var(--radius-lg)' }} />;

    return (
        <div style={{ position: 'relative', height: '320px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
            <div ref={mapRef} style={{ width: '100%', height: '100%' }} />

            <div style={{ position: 'absolute', bottom: '15px', left: '15px', background: 'rgba(15, 23, 42, 0.85)', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.7rem', border: '1px solid var(--border-subtle)', backdropFilter: 'blur(8px)', zIndex: 1000 }}>
                <p style={{ fontWeight: 700, marginBottom: '6px', color: 'var(--text-main)' }}>Risk Intelligence:</p>
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2"><span style={{ width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%' }}></span> Sustainable</div>
                    <div className="flex items-center gap-2"><span style={{ width: '8px', height: '8px', background: 'var(--warning)', borderRadius: '50%' }}></span> Caution</div>
                    <div className="flex items-center gap-2"><span style={{ width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%' }}></span> At Risk</div>
                </div>
            </div>

            <style jsx global>{`
                .ward-label {
                    background: transparent !important;
                    border: none !important;
                    box-shadow: none !important;
                    color: white !important;
                    font-weight: 800 !important;
                    font-size: 10px !important;
                    text-transform: uppercase !important;
                    letter-spacing: 0.05em !important;
                    text-shadow: 0 1px 4px rgba(0,0,0,0.8) !important;
                }
                .leaflet-container {
                    background: #0f172a !important;
                    z-index: 1;
                }
                .leaflet-tile {
                    filter: brightness(0.8) contrast(1.2);
                }
            `}</style>
        </div>
    );
};

export const WardMap = () => {
    const [selectedWard, setSelectedWard] = useState<string | null>(null);

    return (
        <div className="container fade-in">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.025em' }}>Geo-Intelligence</h2>

            <div className="flex flex-col gap-4">
                <WardMapComponent onWardClick={setSelectedWard} selectedWard={selectedWard} />

                {selectedWard ? (
                    <div className="card fade-in" style={{ border: '1px solid var(--primary-light)', background: 'linear-gradient(135deg, var(--bg-card) 0%, #1e293b 100%)' }}>
                        <div className="flex justify-between items-start m-b-4">
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{selectedWard} Zone</h3>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Region: Mangalore Urban Cluster</p>
                            </div>
                            <button onClick={() => setSelectedWard(null)} style={{ background: 'rgba(255,255,255,0.05)', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>✕</button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Supply Meta</p>
                                <h4 style={{ fontWeight: 800, fontSize: '1.1rem' }}>Active</h4>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Sustainability</p>
                                <h4 style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--success)' }}>A+</h4>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Tank Dep.</p>
                                <h4 style={{ fontWeight: 800, fontSize: '1.1rem' }}>42%</h4>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Infrastructure</p>
                                <h4 style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary)' }}>Optimized</h4>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem', borderStyle: 'dashed', background: 'transparent' }}>
                        <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem', opacity: 0.5 }}>🌍</span>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Tap on a ward cluster to view geo-spatial intelligence</p>
                    </div>
                )}
            </div>
        </div>
    );
};
