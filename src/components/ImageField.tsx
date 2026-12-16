import { ChangeEvent, useRef, useState } from 'react';
import { RotateCcw, Upload } from 'lucide-react';
import { fileToCompressedDataUrl } from '../utils/media';
import { SafeImage } from './SafeImage';

interface ImageFieldProps {
  label: string;
  value: string;
  defaultValue?: string;
  onChange: (nextUrl: string) => void;
}

export function ImageField({ label, value, defaultValue, onChange }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      onChange(dataUrl);
    } catch {
      setError('A kép feldolgozása nem sikerült.');
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-display font-bold text-[#233357]">{label}</span>
        {defaultValue && value !== defaultValue && (
          <button
            type="button"
            onClick={() => onChange(defaultValue)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C6882] hover:text-[var(--brand-accent)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Eredeti
          </button>
        )}
      </div>
      <div className="flex items-center gap-3">
        <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#EFEAE4] border border-[#233357]/12 shrink-0">
          <SafeImage src={value} alt={label} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0 space-y-1.5">
          <input
            type="text"
            value={value.startsWith('data:') ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={value.startsWith('data:') ? 'Feltöltött kép mentve' : 'https://... vagy /assets/...'}
            className="w-full rounded-lg border border-[#233357]/18 px-2.5 py-1.5 text-xs focus:outline-none focus:border-[var(--brand-accent)]"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F2F4F8] hover:bg-[#E5EAF2] text-[#233357] text-[11px] font-semibold cursor-pointer"
            >
              <Upload className="w-3 h-3" />
              Kép feltöltése
            </button>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
          </div>
        </div>
      </div>
      {error && <p className="text-[11px] text-rose-600">{error}</p>}
    </div>
  );
}
