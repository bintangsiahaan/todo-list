import axios from 'axios'
import { API_RESOURCE_PATH, DEV_PROXY_BASE } from '@/lib/contants'

const remote = String((import.meta.env && (import.meta.env.VITE_APP_API_URL as string)) || '')
const remoteBase = remote.replace(/\/$/, '')

const client = axios.create({
  baseURL: import.meta.env.DEV ? DEV_PROXY_BASE : remoteBase,
  headers: { 'Content-Type': 'application/json' },
})

const RESOURCE = API_RESOURCE_PATH

function unwrapResponse(res: unknown) {
  if (!res) return res
  if (Array.isArray(res)) return res
  if (typeof res === 'object' && res !== null) {
    const obj = res as Record<string, unknown>
    if (obj.Data) return obj.Data
    if (Array.isArray(obj.data)) return obj.data
    if (obj.items) return obj.items
  }
  return res
}

export default {
  async get(params?: Record<string, unknown>) {
    const r = await client.get(RESOURCE, { params })
    return unwrapResponse(r.data ?? r)
  },

  async store(body: Record<string, unknown>) {
    const r = await client.post(RESOURCE, body)
    return r.data?.data ?? r.data?.Data ?? r.data ?? r
  },

  async find(id: string | number) {
    const r = await client.get(`${RESOURCE}/${id}`)
    return r.data?.data ?? r.data?.Data ?? r.data ?? r
  },

  async show(id: string | number) {
    const r = await client.get(`${RESOURCE}/${id}`)
    return r.data?.data ?? r.data?.Data ?? r.data ?? r
  },

  async update(id: string | number, body: Record<string, unknown>) {
    const r = await client.put(`${RESOURCE}/${id}`, body)
    return r.data?.data ?? r.data?.Data ?? r.data ?? r
  },

  async delete(id: string | number) {
    const r = await client.delete(`${RESOURCE}/${id}`)
    return r.data ?? r
  },
}
