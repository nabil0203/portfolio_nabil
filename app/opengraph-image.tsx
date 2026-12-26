import { ImageResponse } from 'next/og'
import { personalInfo, siteMetadata } from '@/data/portfolioData'

export const runtime = 'edge'
export const alt = `${personalInfo.name} — Software Engineering Portfolio`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  const domain = siteMetadata.url.replace(/^https?:\/\//, '')

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#212529',
          color: '#F8F9FA',
          padding: '72px 80px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              fontSize: 22,
              fontWeight: 600,
              color: '#CED4DA',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            <div
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '9999px',
                backgroundColor: '#F8F9FA',
              }}
            />
            {siteMetadata.siteName}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #495057',
              borderRadius: '9999px',
              padding: '8px 20px',
              fontSize: 18,
              fontWeight: 600,
              color: '#E9ECEF',
            }}
          >
            Open to work
          </div>
        </div>

        {/* Center copy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#F8F9FA',
            }}
          >
            {personalInfo.name}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: '#ADB5BD',
              maxWidth: '920px',
            }}
          >
            {siteMetadata.description}
          </div>
        </div>

        {/* Bottom hairline + domain */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              position: 'relative',
              width: '100%',
              height: '1px',
              backgroundColor: '#495057',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '-1px',
                width: '72px',
                height: '3px',
                backgroundColor: '#F8F9FA',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 22,
              color: '#CED4DA',
            }}
          >
            <span>Django • React • REST APIs • Problem Solving</span>
            <span style={{ color: '#F8F9FA', fontWeight: 600 }}>{domain}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
