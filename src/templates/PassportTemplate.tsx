import type { BadgeData } from '../types';

type Props = { data: BadgeData };

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          letterSpacing: 2,
          color: '#1e40af',
          fontFamily: '"Courier New", monospace',
        }}
      >
        {label.toUpperCase()}
      </div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: '#0f172a',
          fontFamily: '"Courier New", monospace',
          textTransform: 'uppercase',
          borderBottom: '1px dotted #94a3b8',
          paddingBottom: 2,
        }}
      >
        {value || '—'}
      </div>
    </div>
  );
}

export default function PassportTemplate({ data }: Props) {
  return (
    <div
      style={{
        width: 1024,
        height: 640,
        background: data.fundoUrl
          ? `url(${data.fundoUrl}) center/cover`
          : `repeating-linear-gradient(45deg, ${data.fundoCor}, ${data.fundoCor} 10px, rgba(0,0,0,0.02) 10px, rgba(0,0,0,0.02) 20px)`,
        fontFamily: '"Courier New", monospace',
        color: '#0f172a',
        padding: 30,
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      <div
        style={{
          height: '100%',
          border: '3px solid #1e40af',
          padding: 24,
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid #1e40af',
            paddingBottom: 10,
            marginBottom: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 12, letterSpacing: 3, color: '#1e40af' }}>
              REPÚBLICA FEDERATIVA DO BRASIL
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 4 }}>
              IBAMA · IDENTIFICAÇÃO DE AVE
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              border: '1px solid #1e40af',
              padding: '4px 10px',
              color: '#1e40af',
            }}
          >
            Nº {data.anilha || '——'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24, flex: 1 }}>
          {/* Foto */}
          <div
            style={{
              width: 280,
              height: 360,
              border: '2px solid #1e40af',
              background: '#e2e8f0',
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

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: 2 }}>
                {data.especie || 'ESPÉCIE'}
              </div>
              <div style={{ fontStyle: 'italic', color: '#1e40af' }}>
                {data.nomeCientifico}
              </div>
            </div>
            <Field label="Nome" value={data.nome} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Data nasc." value={data.dataNasc} />
              <Field label="Sexo" value={data.sexo} />
            </div>
            <Field label="CTF" value={data.ctf} />
            <Field label="Proprietário" value={data.proprietario} />
          </div>
        </div>

        {/* MRZ-like footer */}
        <div
          style={{
            marginTop: 16,
            paddingTop: 8,
            borderTop: '2px solid #1e40af',
            fontSize: 16,
            letterSpacing: 3,
            color: '#1e40af',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
          }}
        >
          {`BR<<${(data.especie || '').replace(/\s/g, '<')}<<${(data.nome || '').replace(/\s/g, '<')}<<${data.anilha.replace(/\s/g, '<')}`.toUpperCase()}
        </div>
      </div>
    </div>
  );
}
