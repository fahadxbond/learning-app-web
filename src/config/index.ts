// Central place for app-wide constants and environment values.
// When you add the Python backend, put its base URL here.

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const ALLOWED_FILE_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg']

export const MAX_FILE_SIZE_MB = 10
