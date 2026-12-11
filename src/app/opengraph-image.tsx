import { ImageResponse } from 'next/og';
import { portfolio } from '@/data/portfolio';

export const dynamic = 'force-static';
export const alt = `${portfolio.name} — The Developer’s Notebook`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ display: 'flex', width: '100%', height: '100%', flexDirection: 'column',
    justifyContent: 'center', padding: 85, backgroundColor: '#f7f5ed', color: '#262b24', borderLeft: '16px solid #43674c' }}>
    <div style={{ display: 'flex', color: '#43674c', fontSize: 29, marginBottom: 30 }}>The Developer’s Notebook</div>
    <div style={{ display: 'flex', flexDirection: 'column', fontSize: 90, fontWeight: 700, lineHeight: 1.05 }}>
      <span>{portfolio.nameLines[0]}</span><span>{portfolio.nameLines[1]}.</span>
    </div><div style={{ display: 'flex', color: '#505a50', fontSize: 32, marginTop: 30 }}>{portfolio.headline} · Cebu City</div>
  </div>, size);
}
