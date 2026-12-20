'use client';

// Last resort, when even the root layout fails: no translations can load here,
// so both languages are shown (content/microcopy note 12). Plain styles only.
export default function GlobalError() {
  const box = { maxWidth: 480, margin: '10vh auto', padding: 24, background: '#fff', borderRadius: 22, fontFamily: 'system-ui, sans-serif', color: '#1A1A18', lineHeight: 1.6 } as const;
  const btn = { display: 'block', textAlign: 'center', background: '#7A2D35', color: '#FDFAF4', borderRadius: 999, padding: '14px 20px', fontWeight: 700, textDecoration: 'none', marginTop: 12 } as const;
  return (
    <html lang="he" dir="rtl">
      <head><title>תקלה זמנית · Temporary problem | Meroz in Italia</title></head>
      <body style={{ margin: 0, background: '#F5EFE0' }}>
        <main style={box}>
          <h1 style={{ color: '#1D3D2A', fontSize: 26, margin: 0 }}>משהו השתבש בדרך</h1>
          <p>התקלה אצלנו, לא אצלכם. נסו לטעון את העמוד שוב. אם זה חוזר, כתבו לרועי ונטפל בזה.</p>
          <div dir="ltr" lang="en" style={{ textAlign: 'left', borderTop: '1px solid #EDE4CE', marginTop: 16, paddingTop: 16 }}>
            <h2 style={{ color: '#1D3D2A', fontSize: 22, margin: 0 }}>Something went wrong along the way</h2>
            <p>The problem is on our side, not yours. Try loading the page again. If it keeps happening, message Roy and we&apos;ll sort it out.</p>
          </div>
          {/* A full page load on purpose: the app itself has failed. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/he" style={btn}>לדף הבית · Back to home</a>
          <a href="https://wa.me/393517231156" style={{ ...btn, background: '#fff', color: '#1D3D2A', border: '1.5px solid #1D3D2A' }}>כתבו לרועי · Message Roy</a>
        </main>
      </body>
    </html>
  );
}
