export default function LoadingSpinner({ message = 'Analyzing scan...', subMessage }) {
    return (
        <div
            id="loading-spinner"
            className="flex flex-col items-center justify-center gap-6 py-16"
        >
            {/* Outer ring animation */}
            <div className="relative w-20 h-20">
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        border: '2px solid #e5e7eb',
                    }}
                />
                <div
                    className="absolute inset-0 rounded-full spinner"
                    style={{
                        borderWidth: '2px',
                        borderTopColor: '#075985',
                    }}
                />
                <div
                    className="absolute inset-3 rounded-full spinner"
                    style={{
                        borderWidth: '2px',
                        borderTopColor: '#0d9488',
                        animationDirection: 'reverse',
                        animationDuration: '0.6s',
                    }}
                />
                {/* Center icon */}
                <div
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0369a1"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ opacity: 0.8 }}
                    >
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                </div>
            </div>

            <div className="text-center">
                <p className="font-semibold text-base mb-1" style={{ color: '#1f2937' }}>{message}</p>
                {subMessage && (
                    <p className="text-sm" style={{ color: '#6b7280' }}>{subMessage}</p>
                )}
                {/* Progress steps */}
                <div className="flex items-center gap-3 mt-4 justify-center">
                    {['Encoding image', 'Running inference', 'Generating report'].map((step, i) => (
                        <div key={step} className="flex items-center gap-1.5">
                            <div
                                className="w-1.5 h-1.5 rounded-full animate-pulse"
                                style={{
                                    background: '#075985',
                                    animationDelay: `${i * 0.4}s`,
                                }}
                            />
                            <span className="text-xs" style={{ color: '#6b7280' }}>{step}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
