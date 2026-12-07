import { ImageResponse } from 'next/og'
import { profile } from '@/lib/portfolio'

export const alt = `${profile.name} — ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: 80, background: '#F6F3EC', color: '#1A1814', fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#857F73', fontFamily: 'monospace', letterSpacing: 3 }}>
          <span>{profile.name.toUpperCase()}</span>
          <span>{profile.role.toUpperCase()}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 104, lineHeight: 1, letterSpacing: -3 }}>
          <span>Production AI,</span>
          <span style={{ color: '#B04A26', fontStyle: 'italic' }}>built end to end.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#544F46', fontFamily: 'sans-serif' }}>
          LLM apps · AI agents · Generative video · Full-stack · Shopify
        </div>
      </div>
    ),
    size,
  )
}
