import type { Session, PdrItem, Review } from '../types'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${endpoint}`
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    },
    ...options,
  })

  if (!res.ok) {
    throw new Error(`Erro HTTP ${res.status}: ${res.statusText}`)
  }

  return res.json()
}

export async function fetchSessions(): Promise<Session[]> {
  return apiFetch<Session[]>('/sessions')
}

export async function createSession(sessionData: Omit<Session, 'id'>): Promise<Session> {
  return apiFetch<Session>('/sessions', {
    method: 'POST',
    body: JSON.stringify(sessionData),
  })
}

export async function updateSession(id: number, data: Partial<Session>): Promise<Session> {
  return apiFetch<Session>(`/sessions/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteSession(id: number): Promise<void> {
  await apiFetch<void>(`/sessions/${id}`, { method: 'DELETE' })
}

export async function fetchPdrs(): Promise<PdrItem[]> {
  return apiFetch<PdrItem[]>('/pdrs')
}

export async function createPdr(pdrData: Omit<PdrItem, 'id'>): Promise<PdrItem> {
  return apiFetch<PdrItem>('/pdrs', {
    method: 'POST',
    body: JSON.stringify(pdrData),
  })
}

export async function updatePdr(id: number, data: Partial<PdrItem>): Promise<PdrItem> {
  return apiFetch<PdrItem>(`/pdrs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deletePdr(id: number): Promise<void> {
  await apiFetch<void>(`/pdrs/${id}`, { method: 'DELETE' })
}

export async function fetchReviews(): Promise<Review[]> {
  return apiFetch<Review[]>('/reviews')
}

export async function fetchSessionsForReviews(): Promise<Session[]> {
  return apiFetch<Session[]>('/sessions')
}

export async function createReview(reviewData: Omit<Review, 'id'>): Promise<Review> {
  return apiFetch<Review>('/reviews', {
    method: 'POST',
    body: JSON.stringify(reviewData),
  })
}
