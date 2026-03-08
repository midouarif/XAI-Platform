import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

const ACCEPTED_TYPES = {
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'image/webp': ['.webp'],
    'image/dicom': ['.dcm'],
}

const MAX_SIZE_MB = 50

export default function ImageUploader({ file, onFileChange }) {
    const [dragError, setDragError] = useState('')

    const onDrop = useCallback(
        (acceptedFiles, rejectedFiles) => {
            setDragError('')
            if (rejectedFiles.length > 0) {
                const err = rejectedFiles[0].errors[0]
                if (err.code === 'file-too-large') {
                    setDragError(`File too large. Maximum size is ${MAX_SIZE_MB} MB.`)
                } else if (err.code === 'file-invalid-type') {
                    setDragError('Invalid file type. Please upload JPG, PNG, WebP, or DICOM.')
                } else {
                    setDragError(err.message)
                }
                return
            }
            if (acceptedFiles.length > 0) {
                onFileChange(acceptedFiles[0])
            }
        },
        [onFileChange]
    )

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: ACCEPTED_TYPES,
        maxSize: MAX_SIZE_MB * 1024 * 1024,
        multiple: false,
    })

    const previewUrl = file ? URL.createObjectURL(file) : null

    const handleRemove = (e) => {
        e.stopPropagation()
        onFileChange(null)
        setDragError('')
    }

    return (
        <div>
            <p className="section-label">Radiology Image</p>

            {!file ? (
                <div
                    {...getRootProps()}
                    id="image-dropzone"
                    className={`dropzone flex flex-col items-center justify-center gap-4 py-16 px-8 text-center transition-all ${isDragActive ? 'active' : ''
                        }`}
                    style={{ minHeight: '220px' }}
                >
                    <input {...getInputProps()} id="file-input" />

                    {/* Icon */}
                    <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{
                            background: isDragActive
                                ? 'rgba(56, 189, 248, 0.2)'
                                : 'rgba(17, 24, 39, 0.6)',
                            border: `1px solid ${isDragActive ? 'rgba(56, 189, 248, 0.4)' : 'rgba(255, 255, 255, 0.1)'}`,
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={isDragActive ? '#38bdf8' : '#9ca3af'}
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                        </svg>
                    </div>

                    {isDragActive ? (
                        <p className="font-semibold text-base" style={{ color: '#38bdf8' }}>Release to upload</p>
                    ) : (
                        <>
                            <div>
                                <p className="font-semibold text-base mb-1" style={{ color: '#f9fafb' }}>
                                    Drag & drop your scan here
                                </p>
                                <p className="text-sm" style={{ color: '#9ca3af' }}>or click to browse files</p>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap justify-center">
                                {['MRI', 'CT Scan', 'X-Ray', 'DICOM'].map((label) => (
                                    <span key={label} className="badge badge-blue">{label}</span>
                                ))}
                            </div>
                            <p className="text-xs" style={{ color: '#9ca3af' }}>
                                JPG, PNG, WebP, DCM &mdash; max {MAX_SIZE_MB} MB
                            </p>
                        </>
                    )}
                </div>
            ) : (
                <div
                    className="relative rounded-lg overflow-hidden group"
                    style={{ border: '1px solid rgba(255, 255, 255, 0.1)' }}
                >
                    {/* Preview */}
                    <div className="zoom-container" style={{ maxHeight: '320px' }}>
                        <img
                            src={previewUrl}
                            alt="Uploaded scan preview"
                            id="image-preview"
                            className="w-full object-contain"
                            style={{ maxHeight: '320px', background: 'rgba(17, 24, 39, 0.6)' }}
                        />
                    </div>

                    {/* Overlay info */}
                    <div
                        className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-center justify-between"
                        style={{
                            background: 'linear-gradient(transparent, rgba(17, 24, 39, 0.95))',
                        }}
                    >
                        <div className="flex items-center gap-2 min-w-0">
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#0369a1"
                                strokeWidth="2"
                            >
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                <circle cx="8.5" cy="8.5" r="1.5" />
                                <polyline points="21 15 16 10 5 21" />
                            </svg>
                            <span className="text-xs truncate font-medium" style={{ color: '#f9fafb' }}>{file.name}</span>
                            <span className="text-xs shrink-0" style={{ color: '#9ca3af' }}>
                                ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                            </span>
                        </div>
                        <button
                            id="remove-image-btn"
                            onClick={handleRemove}
                            className="ml-3 shrink-0 text-xs px-3 py-1 rounded transition-all"
                            style={{
                                color: '#f9fafb',
                                background: 'rgba(55, 65, 81, 0.8)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            Remove
                        </button>
                    </div>
                </div>
            )}

            {dragError && (
                <p
                    className="mt-2 text-xs px-3 py-2 rounded-lg"
                    style={{ background: '#fee2e2', color: '#991b1b', border: '1px solid #fecaca' }}
                >
                    {dragError}
                </p>
            )}
        </div>
    )
}
