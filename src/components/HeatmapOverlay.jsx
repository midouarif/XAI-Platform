import { useState } from 'react'

export default function HeatmapOverlay({ originalSrc, heatmapSrc, altText = 'Radiology scan' }) {
    const [activeView, setActiveView] = useState('original') // 'original' | 'heatmap' | 'overlay'
    const [opacity, setOpacity] = useState(0.65)
    const [zoomed, setZoomed] = useState(false)

    const views = [
        { key: 'original', label: 'Original' },
        { key: 'heatmap', label: 'Heatmap' },
        { key: 'overlay', label: 'Overlay' },
    ]

    return (
        <div>
            {/* View toggle */}
            <div className="flex items-center justify-between mb-3">
                <p className="section-label" style={{ marginBottom: 0 }}>Scan View</p>
                <div
                    className="flex items-center gap-1 rounded p-1"
                    style={{ background: '#f3f4f6', border: '1px solid #e5e7eb' }}
                >
                    {views.map((v) => (
                        <button
                            key={v.key}
                            id={`view-${v.key}-btn`}
                            onClick={() => setActiveView(v.key)}
                            className={`toggle-btn ${activeView === v.key ? 'active' : 'inactive'}`}
                            aria-pressed={activeView === v.key}
                        >
                            {v.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Image area */}
            <div
                className={`zoom-container relative ${zoomed ? 'zoomed' : ''}`}
                style={{
                    background: '#f9fafb',
                    borderRadius: '0.5rem',
                    border: '1px solid #e5e7eb',
                    minHeight: '260px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
                onClick={() => setZoomed((z) => !z)}
                title={zoomed ? 'Click to zoom out' : 'Click to zoom in'}
            >
                {/* Original */}
                <img
                    src={originalSrc}
                    alt={altText}
                    id="result-original-img"
                    className="w-full object-contain"
                    style={{
                        maxHeight: '420px',
                        display: activeView === 'heatmap' ? 'none' : 'block',
                    }}
                />

                {/* Heatmap layer */}
                {activeView !== 'original' && heatmapSrc && (
                    <img
                        src={heatmapSrc}
                        alt="XAI explainability heatmap"
                        id="result-heatmap-img"
                        className="w-full object-contain"
                        style={{
                            maxHeight: '420px',
                            position: activeView === 'overlay' ? 'absolute' : 'relative',
                            inset: activeView === 'overlay' ? 0 : 'auto',
                            opacity: activeView === 'overlay' ? opacity : 1,
                            mixBlendMode: activeView === 'overlay' ? 'screen' : 'normal',
                            pointerEvents: 'none',
                        }}
                    />
                )}

                {/* Zoom hint */}
                <div
                    className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded"
                    style={{
                        background: 'rgba(255,255,255,0.95)',
                        border: '1px solid #e5e7eb',
                    }}
                >
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#6b7280"
                        strokeWidth="2"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="11" y1="8" x2="11" y2="14" />
                        <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    <span className="text-xs" style={{ color: '#6b7280' }}>
                        {zoomed ? 'Click to reset' : 'Click to zoom'}
                    </span>
                </div>

                {/* View badge */}
                <div
                    className="absolute bottom-3 left-3"
                >
                    <span className={`badge ${activeView === 'heatmap' ? 'badge-cyan' : activeView === 'overlay' ? 'badge-green' : 'badge-blue'}`}>
                        {views.find((v) => v.key === activeView)?.label}
                    </span>
                </div>
            </div>

            {/* Overlay opacity slider */}
            {activeView === 'overlay' && (
                <div className="mt-3 flex items-center gap-3">
                    <span className="text-xs shrink-0" style={{ color: '#6b7280' }}>Heatmap Opacity</span>
                    <input
                        id="opacity-slider"
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={opacity}
                        onChange={(e) => setOpacity(parseFloat(e.target.value))}
                        className="flex-1 h-1 rounded-full appearance-none cursor-pointer"
                        style={{ accentColor: '#075985' }}
                    />
                    <span className="text-xs shrink-0 w-8 text-right" style={{ color: '#9ca3af' }}>
                        {Math.round(opacity * 100)}%
                    </span>
                </div>
            )}

            {/* Legend for heatmap */}
            {activeView !== 'original' && (
                <div
                    className="mt-3 flex items-center justify-between px-3 py-2 rounded"
                    style={{ background: '#f9fafb', border: '1px solid #e5e7eb' }}
                >
                    <span className="text-xs" style={{ color: '#6b7280' }}>Attention intensity</span>
                    <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: '#9ca3af' }}>Low</span>
                        <div
                            className="h-2 w-28 rounded-full"
                            style={{
                                background: 'linear-gradient(90deg, #0c7d8f, #0d9488, #f59e0b, #ef4444)',
                            }}
                        />
                        <span className="text-xs" style={{ color: '#9ca3af' }}>High</span>
                    </div>
                </div>
            )}
        </div>
    )
}
