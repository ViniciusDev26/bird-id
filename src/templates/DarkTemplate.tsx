import type { BadgeData } from '../types';

type Props = { data: BadgeData };

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
        padding: '10px 14px',
        background: 'rgba(255,255,255,0.05)',
        borderLeft: '3px solid #fbbf24',
        borderRadius: 4,
      }}
    >
      <span style={{ fontSize: 13, letterSpacing: 2, color: '#fbbf24' }}>
        {label.toUpperCase()}
      </span>
      <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>
        {value || '—'}
      </span>
    </div>
  );
}

export default function DarkTemplate({ data }: Props) {
  return (
    <div
      style={{
        width: 1024,
        height: 640,
        display: 'flex',
        background: data.fundoUrl
          ? `url(${data.fundoUrl}) center/cover`
          : 'radial-gradient(circle at 80% 20%, #1f2937, #030712)',
        fontFamily: '"Inter", system-ui, sans-serif',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: 460,
          margin: 24,
          borderRadius: 16,
          overflow: 'hidden',
          border: '2px solid #fbbf24',
          boxShadow: '0 0 40px rgba(251,191,36,0.3)',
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
          padding: '32px 32px 32px 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            fontSize: 12,
            letterSpacing: 6,
            color: '#fbbf24',
            fontWeight: 700,
          }}
        >
          ★ IBAMA ★ REGISTRO OFICIAL ★
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 60,
            fontWeight: 900,
            lineHeight: 1,
            background: 'linear-gradient(90deg,#fbbf24,#fff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {data.especie || 'ESPÉCIE'}
        </h1>
        <div style={{ fontSize: 18, fontStyle: 'italic', opacity: 0.8, marginBottom: 8 }}>
          {data.nomeCientifico}
        </div>
        <Row label="Nome" value={data.nome} />
        <Row label="Anilha" value={data.anilha} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Row label="Nasc." value={data.dataNasc} />
          <Row label="Sexo" value={data.sexo} />
        </div>
        <Row label="CTF" value={data.ctf} />
        <Row label="Proprietário" value={data.proprietario} />
      </div>
    </div>
  );
}
