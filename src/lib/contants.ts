export const API_RESOURCE_PATH = '/todo'
export const DEV_PROXY_BASE = '/api'
export const DEFAULT_FETCH_LIMIT = 1000
export const REMOTE_BASE = String((import.meta.env && (import.meta.env.VITE_APP_API_URL as string)) || '')
