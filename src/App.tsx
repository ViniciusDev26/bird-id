import { useEffect, useRef, useState } from 'react';
import { toBlob } from 'html-to-image';
import { removeBackground } from '@imgly/background-removal';
import type { BadgeData, TemplateId } from './types';
import { SEXO_OPTIONS } from './types';
import ClassicTemplate from './templates/ClassicTemplate';
import ModernTemplate from './templates/ModernTemplate';
import VintageTemplate from './templates/VintageTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import NatureTemplate from './templates/NatureTemplate';
import DarkTemplate from './templates/DarkTemplate';
import PassportTemplate from './templates/PassportTemplate';
import './App.css';

const TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: 'classic', label: 'Clássico' },
  { id: 'modern', label: 'Moderno' },
  { id: 'vintage', label: 'Vintage' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'nature', label: 'Nature' },
  { id: 'dark', label: 'Dark' },
  { id: 'passport', label: 'Passaporte' },
];

const PRESET_BG = ['#e5e7eb', '#fde68a', '#bbf7d0', '#bfdbfe', '#fecaca', '#1f2937'];

function renderTemplate(id: TemplateId, data: BadgeData) {
  switch (id) {
    case 'modern':
      return <ModernTemplate data={data} />;
    case 'vintage':
      return <VintageTemplate data={data} />;
    case 'minimal':
      return <MinimalTemplate data={data} />;
    case 'nature':
      return <NatureTemplate data={data} />;
    case 'dark':
      return <DarkTemplate data={data} />;
    case 'passport':
      return <PassportTemplate data={data} />;
    default:
      return <ClassicTemplate data={data} />;
  }
}

export default function App() {
  const [data, setData] = useState<BadgeData>({
    especie: 'ESPÉCIE',
    nomeCientifico: 'Nome científico',
    nome: 'Nome do pássaro',
    anilha: '000000 0.0 XX/X',
    dataNasc: '00/00/0000',
    sexo: 'MACHO',
    ctf: '0000000',
    proprietario: 'Nome do proprietário',
    fotoUrl: null,
    fundoUrl: null,
    fundoCor: '#e5e7eb',
  });
  const [template, setTemplate] = useState<TemplateId>('classic');
  const [processing, setProcessing] = useState(false);
  const [removeBg, setRemoveBg] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const update = <K extends keyof BadgeData>(key: K, value: BadgeData[K]) =>
    setData((d) => ({ ...d, [key]: value }));

  async function blobToDataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result as string);
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  }

  async function handlePhoto(file: File) {
    setProcessing(true);
    try {
      let blob: Blob = file;
      if (removeBg) {
        blob = await removeBackground(file);
      }
      const dataUrl = await blobToDataUrl(blob);
      update('fotoUrl', dataUrl);
    } catch (err) {
      console.error(err);
      alert('Erro ao processar a foto.');
    } finally {
      setProcessing(false);
    }
  }

  async function handleFundo(file: File) {
    const dataUrl = await blobToDataUrl(file);
    update('fundoUrl', dataUrl);
  }

  async function exportPng() {
    const node = previewRef.current;
    if (!node) return;
    const prevTransform = node.style.transform;
    node.style.transform = 'none';
    try {
      const blob = await toBlob(node, {
        pixelRatio: 2,
        cacheBust: true,
        width: 1024,
        height: 640,
      });
      if (!blob) throw new Error('Falha ao gerar imagem');

      const filename = `cracha-${(data.nome || 'passaro').replace(/\s+/g, '-')}.png`;

      // Mobile-friendly: Web Share API with file (works on iOS/Android)
      const file = new File([blob], filename, { type: 'image/png' });
      const nav = navigator as Navigator & {
        canShare?: (data: { files: File[] }) => boolean;
        share?: (data: { files: File[]; title?: string }) => Promise<void>;
      };
      if (nav.canShare?.({ files: [file] }) && nav.share) {
        try {
          await nav.share({ files: [file], title: filename });
          return;
        } catch (err) {
          if ((err as Error).name === 'AbortError') return;
        }
      }

      // Fallback: blob URL download
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.download = filename;
      a.href = url;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error(err);
      alert('Erro ao gerar o crachá: ' + (err as Error).message);
    } finally {
      node.style.transform = prevTransform;
    }
  }

  return (
    <div className="min-h-screen flex flex-col-reverse lg:flex-row gap-4 sm:gap-6 p-3 sm:p-6 bg-slate-900">
      {/* Form */}
      <aside className="w-full lg:w-[380px] bg-slate-800 rounded-2xl p-5 space-y-4 text-slate-100 shadow-xl">
        <h1 className="text-2xl font-bold">Editor de Crachá</h1>
        <p className="text-sm text-slate-400">
          Preencha os dados, escolha um template e exporte o crachá em PNG.
        </p>

        <Section title="Template">
          <div className="grid grid-cols-2 gap-2">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTemplate(t.id)}
                className={`py-2 px-3 rounded-lg text-sm font-medium border transition ${
                  template === t.id
                    ? 'bg-emerald-500 border-emerald-400 text-slate-900'
                    : 'bg-slate-700 border-slate-600 hover:bg-slate-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Section>

        <Section title="Dados">
          <Input label="Espécie" value={data.especie} onChange={(v) => update('especie', v)} />
          <Input
            label="Nome científico"
            value={data.nomeCientifico}
            onChange={(v) => update('nomeCientifico', v)}
          />
          <Input label="Nome" value={data.nome} onChange={(v) => update('nome', v)} />
          <Input label="Nº da anilha" value={data.anilha} onChange={(v) => update('anilha', v)} />
          <div className="grid grid-cols-2 gap-2">
            <Input
              label="Data nasc."
              value={data.dataNasc}
              onChange={(v) => update('dataNasc', v)}
            />
            <Select
              label="Sexo"
              value={data.sexo}
              options={SEXO_OPTIONS as unknown as string[]}
              onChange={(v) => update('sexo', v)}
            />
          </div>
          <Input label="CTF" value={data.ctf} onChange={(v) => update('ctf', v)} />
          <Input
            label="Proprietário"
            value={data.proprietario}
            onChange={(v) => update('proprietario', v)}
          />
        </Section>

        <Section title="Foto do pássaro">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={removeBg}
              onChange={(e) => setRemoveBg(e.target.checked)}
            />
            Remover fundo da foto automaticamente
          </label>
          <FileInput
            onPick={handlePhoto}
            label={processing ? 'Processando…' : 'Selecionar foto'}
            disabled={processing}
          />
          {data.fotoUrl && (
            <button
              onClick={() => update('fotoUrl', null)}
              className="text-xs text-rose-400 hover:underline"
            >
              Remover foto
            </button>
          )}
        </Section>

        <Section title="Fundo do crachá">
          <div className="flex flex-wrap gap-2">
            {PRESET_BG.map((c) => (
              <button
                key={c}
                onClick={() => {
                  update('fundoCor', c);
                  update('fundoUrl', null);
                }}
                className={`w-8 h-8 rounded-full border-2 ${
                  data.fundoCor === c && !data.fundoUrl
                    ? 'border-emerald-400'
                    : 'border-slate-600'
                }`}
                style={{ background: c }}
              />
            ))}
            <input
              type="color"
              value={data.fundoCor}
              onChange={(e) => {
                update('fundoCor', e.target.value);
                update('fundoUrl', null);
              }}
              className="w-8 h-8 rounded-full bg-transparent cursor-pointer"
            />
          </div>
          <FileInput onPick={handleFundo} label="Usar imagem de fundo" />
          {data.fundoUrl && (
            <button
              onClick={() => update('fundoUrl', null)}
              className="text-xs text-rose-400 hover:underline"
            >
              Remover imagem de fundo
            </button>
          )}
        </Section>

        <button
          onClick={exportPng}
          className="w-full py-3 rounded-xl bg-emerald-500 text-slate-900 font-bold hover:bg-emerald-400 transition"
        >
          Baixar PNG
        </button>
      </aside>

      {/* Preview */}
      <main className="flex-1 flex items-start justify-center lg:sticky lg:top-6 lg:self-start">
        <ResponsivePreview previewRef={previewRef}>
          {renderTemplate(template, data)}
        </ResponsivePreview>
      </main>
    </div>
  );
}

const BADGE_W = 1024;
const BADGE_H = 640;

function ResponsivePreview({
  previewRef,
  children,
}: {
  previewRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setScale(Math.min(1, w / BADGE_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="w-full" style={{ maxWidth: BADGE_W }}>
      <div
        style={{
          width: '100%',
          height: BADGE_H * scale,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          ref={previewRef}
          style={{
            width: BADGE_W,
            height: BADGE_H,
            transformOrigin: 'top left',
            transform: `scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h2 className="text-xs uppercase tracking-widest text-slate-400">{title}</h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs text-slate-400">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 focus:border-emerald-400 outline-none text-sm"
      />
    </label>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 focus:border-emerald-400 outline-none text-sm"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function FileInput({
  onPick,
  label,
  disabled,
}: {
  onPick: (f: File) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <label
      className={`block text-center py-2 rounded-lg border border-dashed border-slate-500 text-sm cursor-pointer hover:bg-slate-700 ${
        disabled ? 'opacity-50 pointer-events-none' : ''
      }`}
    >
      {label}
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onPick(f);
          e.target.value = '';
        }}
      />
    </label>
  );
}
