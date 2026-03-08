import axios from 'axios'

/**
 * Axios instance pre-configured for the backend inference API.
 * Change BASE_URL to your actual backend endpoint when ready.
 */
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 120000, // 2 minutes — model inference can be slow
    headers: {
        Accept: 'application/json',
    },
})

// Request interceptor: attach auth token if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// Response interceptor: normalize errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error.response?.data?.detail ||
            error.response?.data?.message ||
            error.message ||
            'An unexpected error occurred.'
        return Promise.reject(new Error(message))
    }
)

// ─── Mock delay helper ────────────────────────────────────────────────────────
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// ─── Mock response ────────────────────────────────────────────────────────────
const MOCK_RESPONSE = {
    report: `**Findings:**

Examination of the submitted scan reveals the following observations:

1. **Brain parenchyma:** No obvious midline shift detected. Grey–white matter differentiation is preserved in the supratentorial compartment.

2. **Ventricles:** The lateral ventricles appear symmetric and within normal size limits for age. No hydrocephalus identified.

3. **Cortical sulci:** Mild prominence of the sulcal spaces may suggest early involutional changes; clinical correlation required.

4. **White matter:** Scattered foci of T2/FLAIR hyperintensity are noted in the periventricular and subcortical white matter. These are nonspecific; differential includes small vessel ischemic changes versus demyelinating lesions.

5. **No acute infarct, hemorrhage, or mass lesion** is identified on the provided sequences.

**Impression:**

Nonspecific periventricular and subcortical white matter changes. No acute intracranial pathology. Clinical correlation and follow-up imaging as clinically indicated.

_This is an AI-generated preliminary report. All findings must be reviewed and confirmed by a licensed radiologist before clinical use._`,

    answer: `Based on analysis of the provided scan, **no definitive tumor mass is identified** on the evaluated sequences. The white matter signal changes noted are nonspecific and less consistent with a primary brain tumor. However, to fully exclude a small or subtle neoplasm, contrast-enhanced sequences and spectroscopy would be recommended. Clinical history and symptomatology remain essential for interpretation.`,

    heatmap_image:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/24701-nature-natural-beauty.jpg/1200px-24701-nature-natural-beauty.jpg',
}

// ─── API functions ────────────────────────────────────────────────────────────

/**
 * Analyze a radiology image with an optional clinical query.
 *
 * @param {File} imageFile - The radiology image file.
 * @param {string} query - Optional clinical question about the image.
 * @param {function} onProgress - Optional upload progress callback (0–100).
 * @returns {Promise<{ report: string, answer: string, heatmap_image: string }>}
 */
export async function analyzeImage(imageFile, query = '', onProgress) {
    // ── MOCK MODE ──────────────────────────────────────────────────────────────
    // Remove this block and uncomment the real API call below when the backend is ready.
    if (import.meta.env.VITE_USE_MOCK !== 'false') {
        await sleep(2800) // Simulate network + model inference latency
        if (onProgress) {
            onProgress(100)
        }
        return { ...MOCK_RESPONSE }
    }

    // ── REAL API CALL ──────────────────────────────────────────────────────────
    // Uncomment when backend is available:
    /*
    const formData = new FormData()
    formData.append('image', imageFile)
    formData.append('query', query)
  
    const response = await api.post('/api/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const pct = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          onProgress(pct)
        }
      },
    })
  
    return response.data
    */
}

export default api
