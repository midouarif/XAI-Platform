const EXAMPLE_QUERIES = [
    'Is there evidence of a tumor in this MRI?',
    'Are there any signs of hemorrhage or infarct?',
    'Describe the white matter changes visible in this scan.',
    'Is there any pleural effusion in this chest X-ray?',
]

export default function QueryInput({ value, onChange }) {
    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <p className="section-label" style={{ marginBottom: 0 }}>
                    Clinical Query
                    <span
                        className="ml-2 text-xs font-normal normal-case tracking-normal"
                        style={{ color: '#9ca3af' }}
                    >
                        (optional)
                    </span>
                </p>
            </div>

            <textarea
                id="query-input"
                className="input-field"
                rows={3}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Ask a clinical question about the scan..."
                maxLength={500}
                aria-label="Clinical query about the radiology scan"
            />

            {/* Character count */}
            <div className="flex items-center justify-between mt-1.5">
                <div className="flex flex-wrap gap-1.5">
                    {EXAMPLE_QUERIES.map((q) => (
                        <button
                            key={q}
                            id={`example-query-${q.slice(0, 20).replace(/\s+/g, '-')}`}
                            onClick={() => onChange(q)}
                            className="text-xs px-2.5 py-1 rounded transition-all"
                            style={{
                                color: '#e5e7eb',
                                background: 'rgba(31, 41, 55, 0.5)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#38bdf8'
                                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.5)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#e5e7eb'
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                            }}
                        >
                            {q.length > 45 ? q.slice(0, 45) + '…' : q}
                        </button>
                    ))}
                </div>
                <span
                    className="text-xs shrink-0 ml-2"
                    style={{ color: value.length > 450 ? '#f87171' : '#9ca3af' }}
                >
                    {value.length}/500
                </span>
            </div>
        </div>
    )
}
