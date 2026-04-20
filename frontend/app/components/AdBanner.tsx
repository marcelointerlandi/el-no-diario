// frontend/app/components/AdBanner.tsx
interface Aviso {
  id: number;
  anunciante: string;
  imagen_url: string | null;
  url_destino: string;
}

export default function AdBanner({ avisos }: { avisos?: Aviso[] }) {
  const lista = avisos?.slice(0, 2) || [];

  if (!lista.length) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
        {[1, 2].map((i) => (
          <div key={i} style={{ background: '#f9f8f5', border: '1px solid #e2e0da', display: 'flex', alignItems: 'center', gap: '20px', padding: '24px 28px', height: '120px' }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', letterSpacing: '.15em', textTransform: 'uppercase', color: '#9c9a94', flexShrink: 0 }}>Publicidad</span>
            <div style={{ width: '1px', height: '48px', background: '#e2e0da', flexShrink: 0 }} />
            <div style={{ flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', color: '#9c9a94' }}>
              Espacio publicitario disponible
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
      {lista.map((aviso) => (
        <a key={aviso.id} href={aviso.url_destino} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{ background: '#f9f8f5', border: '1px solid #e2e0da', display: 'flex', alignItems: 'center', gap: '20px', padding: '24px 28px', height: '120px' }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', letterSpacing: '.15em', textTransform: 'uppercase', color: '#9c9a94', flexShrink: 0 }}>Publicidad</span>
            <div style={{ width: '1px', height: '48px', background: '#e2e0da', flexShrink: 0 }} />
            {aviso.imagen_url ? (
              <img src={aviso.imagen_url} alt={aviso.anunciante} style={{ height: '64px', objectFit: 'contain', maxWidth: '160px' }} />
            ) : (
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '16px', fontWeight: 600, color: '#2d2d2b' }}>{aviso.anunciante}</div>
              </div>
            )}
          </div>
        </a>
      ))}
      {lista.length === 1 && (
        <div style={{ background: '#f9f8f5', border: '1px solid #e2e0da', display: 'flex', alignItems: 'center', gap: '20px', padding: '24px 28px', height: '120px' }}>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', letterSpacing: '.15em', textTransform: 'uppercase', color: '#9c9a94', flexShrink: 0 }}>Publicidad</span>
          <div style={{ width: '1px', height: '48px', background: '#e2e0da', flexShrink: 0 }} />
          <div style={{ flex: 1, fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', color: '#9c9a94' }}>Espacio publicitario disponible</div>
        </div>
      )}
    </div>
  );
}