import type { BadgeData } from '../types';

type Props = { data: BadgeData };

function Tag({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <span
        style={{
          fontSize: 12,
          letterSpacing: 2,
          textTransform: 'uppercase',
          color: '#6b4f2a',
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: '#2b1d0e',
          fontFamily: '"Georgia", serif',
        }}
      >
        {value || '—'}
      </span>
    </div>
  );
}

export default function VintageTemplate({ data }: Props) {
  return (
    <div
      style={{
        width: 1024,
        height: 640,
        background: data.fundoUrl
          ? `url(${data.fundoUrl}) center/cover`
          : `radial-gradient(circle at 30% 20%, #f4e1bd, #d8b67a)`,
        fontFamily: '"Georgia", serif',
        color: '#2b1d0e',
        padding: 24,
        boxSizing: 'border-box',
        display: 'flex',
        gap: 24,
      }}
    >
      <div
        style={{
          width: 380,
          border: '6px double #6b4f2a',
          padding: 10,
          background: '#fff',
          boxShadow: '0 6px 0 rgba(0,0,0,0.15)',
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
          border: '6px double #6b4f2a',
          padding: 24,
          background: 'rgba(255,255,255,0.85)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ textAlign: 'center', borderBottom: '2px solid #6b4f2a', paddingBottom: 8 }}>
          <div style={{ fontSize: 12, letterSpacing: 6 }}>REGISTRO IBAMA</div>
          <h1 style={{ margin: '6px 0 0', fontSize: 50, lineHeight: 1, fontFamily: '"Georgia", serif' }}>
            {data.especie || 'ESPÉCIE'}
          </h1>
          <div style={{ fontStyle: 'italic', fontSize: 18, color: '#6b4f2a' }}>
            {data.nomeCientifico}
          </div>
        </div>
        <Tag label="Nome" value={data.nome} />
        <Tag label="Nº da anilha" value={data.anilha} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Tag label="Data nasc." value={data.dataNasc} />
          <Tag label="Sexo" value={data.sexo} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 12 }}>
          <Tag label="CTF" value={data.ctf} />
          <Tag label="Proprietário" value={data.proprietario} />
        </div>
      </div>
    </div>
  );
}
