import { ImageResponse } from 'next/og'
import { profile } from '@/data/profile'

export const dynamic = 'force-static'

export function GET() {
  return new ImageResponse(
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', padding: 64, color: '#f1f5f9', backgroundColor: '#0d1729',
    }}>
      <div style={{ display: 'flex', color: '#8bdbd1', fontSize: 24 }}>{profile.location}</div>
      <div style={{ display: 'flex', flexDirection: 'column', borderBottom: '2px solid #268b93', paddingBottom: 52 }}>
        <div style={{ display: 'flex', fontSize: 106, letterSpacing: -6 }}>
          {profile.name}<span style={{ color: '#8bdbd1' }}>.</span>
        </div>
        <div style={{ fontSize: 32, color: '#b7c8dd' }}>{profile.title}</div>
      </div>
      <div style={{ display: 'flex', fontSize: 23, color: '#8bdbd1' }}>{profile.availability}</div>
    </div>,
    { width: 1200, height: 630 },
  )
}
