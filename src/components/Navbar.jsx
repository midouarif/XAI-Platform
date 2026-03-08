import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const NAV_LINKS = [
    { label: 'Home', to: '/' },
    { label: 'Analyze', to: '/analyze' },
]

export default function Navbar() {
    const location = useLocation()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <nav
            id="main-navbar"
            className="fixed top-0 left-0 right-0 z-50"
            style={{
                background: '#ffffff',
                borderBottom: '1px solid #e5e7eb',
            }}
        >
            <div style={{
                position: 'relative',
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '0 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '4rem',
            }}>
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div
                        className="w-8 h-8 rounded flex items-center justify-center relative"
                        style={{ background: '#075985' }}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                        </svg>
                    </div>
                    <span
                        className="font-bold text-lg"
                        style={{ color: '#075985', fontFamily: "'Inter', sans-serif" }}
                    >
                        RadVision
                    </span>
                </Link>

                {/* Desktop nav links */}
                <div className="hidden md:flex" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    {NAV_LINKS.map((link) => {
                        const active = location.pathname === link.to
                        return (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="px-4 py-2 text-base font-medium transition-all duration-200"
                                style={{
                                    color: active ? '#075985' : '#6b7280',
                                    borderBottom: active ? '2px solid #075985' : '2px solid transparent',
                                }}
                            >
                                {link.label}
                            </Link>
                        )
                    })}
                </div>

                {/* CTA + Status */}
                <div className="hidden md:flex" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div className="relative w-2 h-2">
                            <span
                                className="dot-ping absolute inset-0 rounded-full"
                                style={{ background: '#059669' }}
                            />
                            <span
                                className="relative block w-2 h-2 rounded-full"
                                style={{ background: '#059669' }}
                            />
                        </div>
                        <span className="text-xs font-medium" style={{ color: '#6b7280' }}>System Online</span>
                    </div>

                    <Link
                        to="/analyze"
                        id="navbar-cta-btn"
                        className="btn-primary text-sm py-2 px-5"
                        style={{ padding: '0.5rem 1.25rem' }}
                    >
                        Start Analysis
                    </Link>
                </div>

                {/* Mobile hamburger */}
                <button
                    id="mobile-menu-btn"
                    className="md:hidden p-2 rounded-lg transition-colors"
                    style={{ color: '#6b7280' }}
                    onClick={() => setMobileMenuOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div
                    className="md:hidden px-6 pb-4 pt-2 flex flex-col gap-1"
                    style={{ borderTop: '1px solid #e5e7eb', background: '#f9fafb' }}
                >
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className="px-4 py-3 rounded text-sm font-medium"
                            style={{ color: '#374151' }}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        to="/analyze"
                        className="btn-primary text-center text-sm mt-2"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Start Analysis
                    </Link>
                </div>
            )}
        </nav>
    )
}
