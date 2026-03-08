import { useState } from 'react'

// Very lightweight markdown-to-HTML for the report (no external dep)
function renderMarkdown(text) {
    if (!text) return ''
    return text
        .split('\n')
        .map((line) => {
            // Bold
            line = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            // Italic
            line = line.replace(/\*(.+?)\*/g, '<em>$1</em>')
            // List item
            if (/^\d+\.\s/.test(line)) {
                return `<div class="report-list-item">${line.replace(/^\d+\.\s/, '<span class="item-num">' + line.match(/^\d+/)[0] + '.</span> ')}</div>`
            }
            // Heading
            if (line.startsWith('**') && line.endsWith('**')) return `<p class="report-heading">${line}</p>`
            // Empty line
            if (line.trim() === '') return '<br/>'
            return `<p>${line}</p>`
        })
        .join('')
}

export default function ReportPanel({ report, answer, query }) {
    const [activeTab, setActiveTab] = useState('report') // 'report' | 'answer'
    const [copied, setCopied] = useState(false)

    const contentToCopy = activeTab === 'report' ? report : answer

    const handleCopy = () => {
        navigator.clipboard.writeText(contentToCopy).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        })
    }

    const tabs = [
        { key: 'report', label: 'AI Report', icon: '📋' },
        ...(answer ? [{ key: 'answer', label: 'Query Answer', icon: '💬' }] : []),
    ]

    return (
        <div
            className="flex flex-col h-full"
            style={{
                background: 'rgba(31, 41, 55, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '0.75rem',
                overflow: 'hidden',
            }}
        >
            {/* Header */}
            <div
                className="flex items-center justify-between px-5 py-3"
                style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}
            >
                <div className="flex items-center gap-1">
                    {tabs.map((tab) => (
                        <button
                            key={tab.key}
                            id={`report-tab-${tab.key}`}
                            onClick={() => setActiveTab(tab.key)}
                            className={`toggle-btn flex items-center gap-1.5 ${activeTab === tab.key ? 'active' : 'inactive'}`}
                        >
                            <span>{tab.icon}</span>
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                <button
                    id="copy-report-btn"
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded transition-all"
                    style={{
                        color: copied ? '#34d399' : '#e5e7eb',
                        background: copied ? 'rgba(52, 211, 153, 0.2)' : 'rgba(17, 24, 39, 0.4)',
                        border: copied ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                >
                    {copied ? (
                        <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                            Copied!
                        </>
                    ) : (
                        <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            Copy
                        </>
                    )}
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5" style={{ maxHeight: '460px' }}>
                {activeTab === 'report' && (
                    <div
                        id="ai-report-content"
                        className="report-content"
                        style={{
                            color: '#d1d5db',
                            fontSize: '0.875rem',
                            lineHeight: '1.8',
                        }}
                        dangerouslySetInnerHTML={{ __html: renderMarkdown(report) }}
                    />
                )}

                {activeTab === 'answer' && answer && (
                    <div id="query-answer-content">
                        {query && (
                            <div
                                className="mb-4 px-4 py-3 rounded flex items-start gap-3"
                                style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)' }}
                            >
                                <svg
                                    className="shrink-0 mt-0.5"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#38bdf8"
                                    strokeWidth="2"
                                >
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 16v-4M12 8h.01" />
                                </svg>
                                <p className="text-sm" style={{ color: '#38bdf8' }}>
                                    <strong>Your question:</strong> {query}
                                </p>
                            </div>
                        )}
                        <div
                            className="report-content"
                            style={{ color: '#d1d5db', fontSize: '0.875rem', lineHeight: '1.8' }}
                            dangerouslySetInnerHTML={{ __html: renderMarkdown(answer) }}
                        />
                    </div>
                )}
            </div>

            {/* Disclaimer */}
            <div
                className="px-5 py-3 flex items-start gap-2"
                style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(17, 24, 39, 0.6)' }}
            >
                <svg
                    className="shrink-0 mt-0.5"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#9ca3af"
                    strokeWidth="2"
                >
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <p className="text-xs" style={{ color: '#9ca3af' }}>
                    For research use only. Always verify AI findings with a licensed radiologist before clinical decisions.
                </p>
            </div>
        </div>
    )
}
