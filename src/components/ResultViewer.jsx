import HeatmapOverlay from './HeatmapOverlay'
import ReportPanel from './ReportPanel'

export default function ResultViewer({ results, originalImageSrc, query }) {
    const { report, answer, heatmap_image } = results

    return (
        <div id="result-viewer" className="animate-fadeInUp">
            {/* Section header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div>
                    <p className="section-label" style={{ color: '#38bdf8' }}>Analysis Complete</p>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f9fafb' }}>
                        Results
                    </h2>
                </div>
                <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
                    padding: '0.375rem 0.75rem', borderRadius: '0.375rem',
                    background: 'rgba(52, 211, 153, 0.2)', border: '1px solid rgba(52, 211, 153, 0.4)',
                }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#34d399' }}>
                        Analysis complete
                    </span>
                </div>
            </div>

            {/* Main two-column grid: image | report */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1.5rem',
            }}>
                {/* Left: image viewer */}
                <div className="card" style={{ padding: '1.25rem' }}>
                    <HeatmapOverlay
                        originalSrc={originalImageSrc}
                        heatmapSrc={heatmap_image}
                    />
                </div>

                {/* Right: report panel */}
                <div style={{ minHeight: '400px' }}>
                    <ReportPanel report={report} answer={answer} query={query} />
                </div>
            </div>

            {/* XAI explanation note */}
            <div style={{
                marginTop: '1.5rem',
                display: 'flex', alignItems: 'flex-start', gap: '1rem',
                padding: '1rem 1.25rem', borderRadius: '0.5rem',
                background: 'rgba(45, 212, 191, 0.15)', border: '1px solid rgba(45, 212, 191, 0.3)',
            }}>
                <div style={{
                    width: '40px', height: '40px', borderRadius: '0.375rem', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(45, 212, 191, 0.2)',
                }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                </div>
                <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', color: '#2dd4bf' }}>
                        About Explainability (XAI)
                    </p>
                    <p style={{ fontSize: '0.875rem', color: '#d1d5db', lineHeight: 1.7 }}>
                        The heatmap overlay uses Grad-CAM attribution to highlight regions the model found most
                        relevant when generating its report.{' '}
                        <strong style={{ color: '#34d399' }}>Red/warm areas</strong> indicate high model attention;{' '}
                        <strong style={{ color: '#38bdf8' }}>blue/cool areas</strong> indicate low attention.
                        This visualization aids transparency but is not a diagnostic tool.
                    </p>
                </div>
            </div>
        </div>
    )
}
