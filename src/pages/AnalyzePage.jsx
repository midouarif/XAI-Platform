import { useState, useRef } from 'react'
import ImageUploader from '../components/ImageUploader'
import QueryInput from '../components/QueryInput'
import AnalyzeButton from '../components/AnalyzeButton'
import LoadingSpinner from '../components/LoadingSpinner'
import ResultViewer from '../components/ResultViewer'
import { analyzeImage } from '../api/api'

export default function AnalyzePage() {
    const [file, setFile] = useState(null)
    const [query, setQuery] = useState('')
    const [loading, setLoading] = useState(false)
    const [results, setResults] = useState(null)
    const [error, setError] = useState('')
    const [originalPreviewUrl, setOriginalPreviewUrl] = useState(null)
    const resultsRef = useRef(null)

    const handleFileChange = (newFile) => {
        setFile(newFile)
        setResults(null)
        setError('')
        if (newFile) {
            setOriginalPreviewUrl(URL.createObjectURL(newFile))
        } else {
            setOriginalPreviewUrl(null)
        }
    }

    const handleAnalyze = async () => {
        if (!file) {
            setError('Please upload a radiology image before analyzing.')
            return
        }
        setLoading(true)
        setError('')
        setResults(null)
        try {
            const data = await analyzeImage(file, query)
            setResults(data)
            setTimeout(() => {
                resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }, 200)
        } catch (err) {
            setError(err.message || 'Analysis failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleReset = () => {
        setFile(null)
        setQuery('')
        setResults(null)
        setError('')
        setOriginalPreviewUrl(null)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <main style={{ paddingTop: '88px', paddingBottom: '5rem', paddingLeft: '1.5rem', paddingRight: '1.5rem', background: '#111827', minHeight: '100vh' }}>
            {/* Centered container */}
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

                {/* Page header */}
                <div className="animate-fadeInUp" style={{ marginBottom: '2rem' }}>
                    <p className="section-label" style={{ color: '#38bdf8' }}>Radiology Analysis</p>
                    <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 700, marginBottom: '0.5rem', color: '#f9fafb' }}>
                        Upload &amp; Analyze Scan
                    </h1>
                    <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>
                        Upload your radiology image and optionally provide a clinical question.
                    </p>
                </div>

                {/* ── Input Card ─────────────────────────────────────────── */}
                <div
                    className="card animate-fadeInUp-delay-1"
                    style={{ marginBottom: '2rem', padding: '2rem', background: 'rgba(31, 41, 55, 0.5)', borderColor: 'rgba(255, 255, 255, 0.1)' }}
                >
                    {/* Two-column flex layout: image (left, wider) + controls (right) */}
                    <div style={{
                        display: 'flex',
                        gap: '1.75rem',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                    }}>
                        {/* Left: Image uploader — takes remaining space */}
                        <div style={{ flex: '1 1 420px', minWidth: '0' }}>
                            <ImageUploader file={file} onFileChange={handleFileChange} />
                        </div>

                        {/* Right: Query + info + button */}
                        <div style={{
                            flex: '0 0 320px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.25rem',
                        }}>
                            <QueryInput value={query} onChange={setQuery} />

                            {/* Accepted formats panel */}
                            <div style={{
                                borderRadius: '0.5rem',
                                padding: '1rem',
                                background: 'rgba(17, 24, 39, 0.4)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}>
                                <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#38bdf8', marginBottom: '0.75rem' }}>
                                    Accepted Formats
                                </p>
                                {[
                                    { label: 'MRI', sub: 'Brain, Spine, Body' },
                                    { label: 'CT Scan', sub: 'Thorax, Abdomen, Head' },
                                    { label: 'X-Ray', sub: 'Chest, Bone, Dental' },
                                    { label: 'DICOM (.dcm)', sub: 'Standard clinical format' },
                                ].map((item) => (
                                    <div
                                        key={item.label}
                                        style={{
                                            display: 'flex', justifyContent: 'space-between',
                                            alignItems: 'center', padding: '0.375rem 0',
                                            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                                        }}
                                    >
                                        <span style={{ fontSize: '0.8rem', color: '#e5e7eb' }}>{item.label}</span>
                                        <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{item.sub}</span>
                                    </div>
                                ))}
                            </div>

                            <AnalyzeButton
                                onClick={handleAnalyze}
                                disabled={!file || loading}
                                loading={loading}
                            />
                        </div>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div style={{
                            marginTop: '1rem',
                            display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
                            padding: '0.75rem 1rem', borderRadius: '0.5rem',
                            background: '#fee2e2', border: '1px solid #fecaca',
                        }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#991b1b" strokeWidth="2" style={{ flexShrink: 0, marginTop: '2px' }}>
                                <circle cx="12" cy="12" r="10" />
                                <line x1="15" y1="9" x2="9" y2="15" />
                                <line x1="9" y1="9" x2="15" y2="15" />
                            </svg>
                            <p id="error-message" style={{ fontSize: '0.875rem', color: '#991b1b' }}>{error}</p>
                        </div>
                    )}
                </div>

                {/* ── Loading State ─────────────────────────────────────── */}
                {loading && (
                    <div className="card animate-fadeInUp" style={{ padding: '2rem', background: 'rgba(31, 41, 55, 0.5)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                        <LoadingSpinner
                            message="Analyzing your radiology scan..."
                            subMessage="This typically takes 3–8 seconds depending on image complexity."
                        />
                    </div>
                )}

                {/* ── Results ───────────────────────────────────────────── */}
                {results && !loading && (
                    <div ref={resultsRef}>
                        <div className="divider" style={{ margin: '2rem 0' }} />
                        <ResultViewer
                            results={results}
                            originalImageSrc={originalPreviewUrl}
                            query={query}
                        />

                        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
                            <button
                                id="new-analysis-btn"
                                onClick={handleReset}
                                className="btn-secondary"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                    <path d="M3 3v5h5" />
                                </svg>
                                New Analysis
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </main>
    )
}
