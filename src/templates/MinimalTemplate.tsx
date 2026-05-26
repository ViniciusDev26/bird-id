import type { BadgeData } from '../types';

type Props = { data: BadgeData };

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: '12px 16px' }}>
      <div style={{ fontSize: 11, letterSpacing: 2, color: '#64748b' }}>
        {label.toUpperCase()}
      </div>
      <div style={{ fontSize: 22, fontWeight: 600, color: '#0f172a', marginTop: 2 }}>
        {value || '—'}
      </div>
    </div>
  );
}

export default function MinimalTemplate({ data }: Props) {
  return (
    <div
      style={{
        width: 1024,
        height: 640,
        display: 'flex',
        background: data.fundoUrl ? `url(${data.fundoUrl}) center/cover` : '#fff',
        fontFamily: '"Helvetica Neue", Arial, sans-serif',
        color: '#0f172a',
      }}
    >
      <div
        style={{
          width: 480,
          height: '100%',
          background: data.fundoCor,
          position: 'relative',
          overflow: 'hidden',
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
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
          background: '#fff',
        }}
      >
        <div
          style={{
            width: 40,
            height: 4,
            background: '#10b981',
            marginBottom: 18,
          }}
        />
        <h1 style={{ margin: 0, fontSize: 48, fontWeight: 800, lineHeight: 1 }}>
          {data.especie || 'ESPÉCIE'}
        </h1>
        <div style={{ fontSize: 17, fontStyle: 'italic', color: '#64748b', marginBottom: 24 }}>
          {data.nomeCientifico}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            borderTop: '1px solid #e2e8f0',
            borderLeft: '1px solid #e2e8f0',
          }}
        >
          {[
            { l: 'Nome', v: data.nome },
            { l: 'Anilha', v: data.anilha },
            { l: 'Data nasc.', v: data.dataNasc },
            { l: 'Sexo', v: data.sexo },
            { l: 'CTF', v: data.ctf },
            { l: 'Proprietário', v: data.proprietario },
          ].map((c) => (
            <div
              key={c.l}
              style={{
                borderRight: '1px solid #e2e8f0',
                borderBottom: '1px solid #e2e8f0',
              }}
            >
              <Cell label={c.l} value={c.v} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
