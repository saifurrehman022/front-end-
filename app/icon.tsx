import { ImageResponse } from 'next/og'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: '#1A1814', borderRadius: 16,
          color: '#F6F3EC', fontSize: 40, fontStyle: 'italic', fontFamily: 'serif',
        }}
      >
        S
      </div>
    ),
    size,
  )
}
