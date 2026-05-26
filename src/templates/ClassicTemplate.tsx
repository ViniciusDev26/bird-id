import type { BadgeData } from '../types';

type Props = { data: BadgeData };

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="relative flex items-center"
      style={{
        border: '4px solid #000',
        borderRadius: '9999px',
        background: '#fff',
        padding: '14px 22px',
        boxShadow: '4px 4px 0 #000',
        minHeight: 60,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: -12,
          left: 22,
          background: '#fff',
          padding: '0 8px',
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: 0.5,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontWeight: 700,
          fontSize: 28,
          marginLeft: 'auto',
          marginRight: 'auto',
          color: '#000',
        }}
      >
        {value || ' '}
      </span>
    </div>
  );
}

export default function ClassicTemplate({ data }: Props) {
  return (
    <div
      style={{
        width: 1024,
        height: 640,
        display: 'flex',
        background: data.fundoUrl
          ? `url(${data.fundoUrl}) center/cover`
          : data.fundoCor,
        fontFamily: 'Arial, sans-serif',
        color: '#000',
        position: 'relative',
      }}
    >
      {/* Foto à esquerda */}
      <div
        style={{
          width: 430,
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          background: 'rgba(0,0,0,0.05)',
        }}
      >
        {data.fotoUrl && (
          <img
            src={data.fotoUrl}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            crossOrigin="anonymous"
          />
        )}
        {/* Nome científico em curva */}
        {data.nomeCientifico && (
          <svg
            viewBox="0 0 430 640"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            <defs>
              <path
                id="curve-classic"
                d="M 30 560 Q 215 470, 400 560"
                fill="transparent"
              />
            </defs>
            <text
              fontSize="26"
              fontStyle="italic"
              fontWeight="700"
              fill="#fff"
              stroke="#000"
              strokeWidth="0.8"
              letterSpacing="2"
            >
              <textPath href="#curve-classic" startOffset="50%" textAnchor="middle">
                {data.nomeCientifico.toUpperCase()}
              </textPath>
            </text>
          </svg>
        )}
      </div>

      {/* Painel à direita */}
      <div
        style={{
          flex: 1,
          padding: '24px 30px 30px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 72,
            fontWeight: 900,
            textAlign: 'center',
            letterSpacing: 2,
            transform: 'rotate(-2deg)',
            lineHeight: 1,
          }}
        >
          {data.especie || 'ESPÉCIE'}
        </h1>

        <Field label="NOME" value={data.nome} />
        <Field label="Nº DA ANILHA." value={data.anilha} />
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 12 }}>
          <Field label="DATA NASC." value={data.dataNasc} />
          <Field label="SEXO." value={data.sexo} />
        </div>
        <Field label="CTF." value={data.ctf} />
        <Field label="PROPRIETARIO." value={data.proprietario} />
      </div>
    </div>
  );
}
