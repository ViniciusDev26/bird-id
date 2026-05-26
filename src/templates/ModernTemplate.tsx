import type { BadgeData } from '../types';

type Props = { data: BadgeData };

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 14,
        alignItems: 'baseline',
        borderBottom: '1px solid rgba(255,255,255,0.25)',
        padding: '10px 0',
      }}
    >
      <span style={{ fontSize: 14, opacity: 0.7, width: 130, letterSpacing: 1 }}>
        {label}
      </span>
      <span style={{ fontSize: 24, fontWeight: 600, flex: 1 }}>{value || '—'}</span>
    </div>
  );
}

export default function ModernTemplate({ data }: Props) {
  return (
    <div
      style={{
        width: 1024,
        height: 640,
        display: 'flex',
        fontFamily: '"Inter", system-ui, sans-serif',
        background: data.fundoUrl
          ? `url(${data.fundoUrl}) center/cover`
          : `linear-gradient(135deg, ${data.fundoCor}, #0f172a)`,
        color: '#fff',
      }}
    >
      <div
        style={{
          width: 440,
          margin: 30,
          borderRadius: 24,
          overflow: 'hidden',
          background: 'rgba(0,0,0,0.25)',
          position: 'relative',
        }}
      >
        {data.fotoUrl && (
          <img
            src={data.fotoUrl}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            crossOrigin="anonymous"
          />
        )}
      </div>

      <div
        style={{
          flex: 1,
          padding: '40px 36px 30px 4px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ fontSize: 14, letterSpacing: 4, opacity: 0.7 }}>
          IBAMA · BRASIL
        </div>
        <h1
          style={{
            margin: '6px 0 2px',
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: 1,
            lineHeight: 1,
          }}
        >
          {data.especie || 'ESPÉCIE'}
        </h1>
        <div style={{ fontSize: 20, fontStyle: 'italic', opacity: 0.8, marginBottom: 14 }}>
          {data.nomeCientifico}
        </div>

        <Row label="NOME" value={data.nome} />
        <Row label="ANILHA" value={data.anilha} />
        <Row label="DATA NASC." value={data.dataNasc} />
        <Row label="SEXO" value={data.sexo} />
        <Row label="CTF" value={data.ctf} />
        <Row label="PROPRIETÁRIO" value={data.proprietario} />
      </div>
    </div>
  );
}
