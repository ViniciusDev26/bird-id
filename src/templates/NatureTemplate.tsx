import type { BadgeData } from '../types';

type Props = { data: BadgeData };

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        background: 'rgba(255,255,255,0.9)',
        borderRadius: 9999,
        padding: '8px 16px',
        backdropFilter: 'blur(4px)',
      }}
    >
      <span
        style={{
          background: '#065f46',
          color: '#fff',
          fontSize: 11,
          letterSpacing: 1.5,
          padding: '4px 10px',
          borderRadius: 9999,
          fontWeight: 700,
        }}
      >
        {label.toUpperCase()}
      </span>
      <span style={{ fontSize: 20, fontWeight: 600, color: '#0f172a' }}>
        {value || '—'}
      </span>
    </div>
  );
}

export default function NatureTemplate({ data }: Props) {
  return (
    <div
      style={{
        width: 1024,
        height: 640,
        position: 'relative',
        fontFamily: '"Inter", system-ui, sans-serif',
        background: data.fundoUrl
          ? `url(${data.fundoUrl}) center/cover`
          : 'linear-gradient(135deg,#065f46,#10b981,#a7f3d0)',
        overflow: 'hidden',
      }}
    >
      {/* Foto circular grande à esquerda */}
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 60,
          width: 520,
          height: 520,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '10px solid #fff',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
          background: '#e2e8f0',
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
          position: 'absolute',
          left: 480,
          top: 60,
          right: 40,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          color: '#fff',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 64,
            fontWeight: 900,
            textShadow: '0 4px 12px rgba(0,0,0,0.3)',
            lineHeight: 1,
          }}
        >
          {data.especie || 'ESPÉCIE'}
        </h1>
        <div
          style={{
            fontSize: 18,
            fontStyle: 'italic',
            opacity: 0.95,
            marginBottom: 8,
            textShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}
        >
          {data.nomeCientifico}
        </div>
        <Pill label="Nome" value={data.nome} />
        <Pill label="Anilha" value={data.anilha} />
        <Pill label="Nasc." value={data.dataNasc} />
        <Pill label="Sexo" value={data.sexo} />
        <Pill label="CTF" value={data.ctf} />
        <Pill label="Proprietário" value={data.proprietario} />
      </div>
    </div>
  );
}
