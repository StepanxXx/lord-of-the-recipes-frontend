import { ImageResponse } from 'next/og';

export const alt = 'Foodies — discover, create, and share recipes';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: 'center',
        background: '#050505',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        justifyContent: 'center',
        width: '100%',
      }}
    >
      <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4 }}>
        foodies
      </div>
      <div style={{ fontSize: 32, marginTop: 24, opacity: 0.72 }}>
        Discover, create, and share delicious recipes.
      </div>
    </div>,
    size
  );
}
