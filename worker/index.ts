import { ContactRequestSchema } from '../src/data/contracts/contactRequest'

const RATE_LIMIT = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; upgrade-insecure-requests",
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'X-Frame-Options': 'DENY',
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store',
}

function rateLimited(ip: string) {
  const now = Date.now()
  const requests = (RATE_LIMIT.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  )
  if (requests.length >= MAX_PER_WINDOW) return true
  requests.push(now)
  RATE_LIMIT.set(ip, requests)
  return false
}

function jsonResponse(body: object, status: number, extraHeaders?: HeadersInit) {
  const headers = new Headers(SECURITY_HEADERS)
  headers.set('Content-Type', 'application/json; charset=utf-8')
  new Headers(extraHeaders).forEach((value, key) => headers.set(key, value))
  return new Response(JSON.stringify(body), { status, headers })
}

export default {
  async fetch(request: Request): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname !== '/api/contact') {
      return jsonResponse({ error: 'Introuvable.' }, 404)
    }

    if (request.method !== 'POST') {
      return jsonResponse(
        { error: 'Méthode non autorisée.' },
        405,
        { Allow: 'POST' },
      )
    }

    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
    if (rateLimited(ip)) {
      return jsonResponse(
        { error: 'Trop de demandes. Réessayez plus tard.' },
        429,
      )
    }

    const body: unknown = await request.json().catch(() => undefined)
    if (
      typeof body === 'object' &&
      body !== null &&
      !Array.isArray(body) &&
      'website' in body &&
      typeof body.website === 'string' &&
      body.website
    ) {
      return jsonResponse({ ok: true }, 200)
    }

    if (!ContactRequestSchema.safeParse(body).success) {
      return jsonResponse({ error: 'Formulaire invalide.' }, 400)
    }

    return jsonResponse(
      { error: 'Le service de courriel n’est pas configuré.' },
      503,
    )
  },
}
