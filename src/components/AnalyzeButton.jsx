export default function AnalyzeButton({ onClick, disabled, loading }) {
    return (
        <button
            id="analyze-btn"
            onClick={onClick}
            disabled={disabled || loading}
            className="btn-primary w-full flex items-center justify-center gap-3 text-base"
            style={{ padding: '0.875rem 2rem' }}
            aria-busy={loading}
            aria-label="Analyze radiology image"
        >
            {loading ? (
                <>
                    <span className="spinner w-5 h-5" />
                    <span>Analyzing...</span>
                </>
            ) : (
                <>
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    <span>Analyze Scan</span>
                </>
            )}
        </button>
    )
}
