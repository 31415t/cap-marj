import { describe, expect, it } from 'vitest'
import worker from '../../worker/index'

const validPayload = {
  name: 'Jean Renold',
  email: 'jean@example.com',
  phone: '',
  serviceId: '',
  message: 'Bonjour, je voudrais des informations.',
  website: '',
}

function request(
  body: unknown,
  headers: Record<string, string> = {},
  method = 'POST',
) {
  return new Request('https://cap-marj.org/api/contact', {
    method,
    headers: {
      'Content-Type': 'application/json',
      'CF-Connecting-IP': crypto.randomUUID(),
      ...headers,
    },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
  })
}

describe('contact Worker', () => {
  it('only accepts POST on the contact endpoint', async () => {
    const response = await worker.fetch(request(undefined, {}, 'GET'))

    expect(response.status).toBe(405)
    expect(response.headers.get('Allow')).toBe('POST')
  })

  it('returns an explicit unavailable response until email is configured', async () => {
    const response = await worker.fetch(request(validPayload))

    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({
      error: 'Le service de courriel n’est pas configuré.',
    })
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(response.headers.get('Content-Security-Policy')).toContain("default-src 'self'")
  })

  it('rejects invalid requests and acknowledges honeypot submissions', async () => {
    const invalid = await worker.fetch(request({ ...validPayload, email: 'invalid' }))
    const honeypot = await worker.fetch(
      request({ ...validPayload, website: 'https://spam.example' }),
    )

    expect(invalid.status).toBe(400)
    expect(honeypot.status).toBe(200)
    expect(await honeypot.json()).toEqual({ ok: true })
  })

  it('limits repeated requests from the same IP', async () => {
    const ip = '198.51.100.24'
    for (let count = 0; count < 5; count += 1) {
      const response = await worker.fetch(
        request(validPayload, { 'CF-Connecting-IP': ip }),
      )
      expect(response.status).toBe(503)
    }

    const limited = await worker.fetch(
      request(validPayload, { 'CF-Connecting-IP': ip }),
    )
    expect(limited.status).toBe(429)
  })

  it('returns 404 for other API routes', async () => {
    const response = await worker.fetch(
      new Request('https://cap-marj.org/api/other', { method: 'POST' }),
    )

    expect(response.status).toBe(404)
  })
})
