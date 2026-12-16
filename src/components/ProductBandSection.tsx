import { Pencil, Trash2 } from 'lucide-react';
import { Lang, ProductLine } from '../types/site';

interface ProductBandSectionProps {
  lines: ProductLine[];
  lang: Lang;
  editMode: boolean;
  showBottomArch?: boolean;
  onFocusEditor: () => void;
  onDeleteBlock: () => void;
}

export function ProductBandSection({
  lines,
  lang,
  editMode,
  showBottomArch = true,
  onFocusEditor,
  onDeleteBlock,
}: ProductBandSectionProps) {
  return (
    <section id="termekek" className="relative z-20 bg-white">
      {editMode && (
        <div className="absolute top-3 right-5 z-40 flex items-center gap-2">
          <button
            type="button"
            onClick={onFocusEditor}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2F4F8] text-[#233357] text-xs font-display font-bold shadow-sm hover:bg-[var(--brand-accent)] hover:text-white transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            {lang === 'hu' ? 'Termékek' : 'Edit products'}
          </button>
          <button
            type="button"
            onClick={onDeleteBlock}
            aria-label={lang === 'hu' ? 'Termékcsaládok blokk törlése' : 'Delete product band'}
            title={lang === 'hu' ? 'Blokk törlése' : 'Delete block'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F2F4F8] text-rose-600 shadow-sm hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="relative z-30 max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-3 items-stretch">
        {lines.map((line, idx) => (
          <div
            key={line.id}
            onClick={editMode ? onFocusEditor : undefined}
            className={`group relative py-6 sm:py-7 lg:py-8 px-6 flex items-center justify-center ${
              editMode ? 'cursor-pointer' : ''
            }`}
          >
            {idx === 1 && (
              <>
                <span
                  aria-hidden="true"
                  className={`hidden sm:block absolute right-full -top-5 lg:-top-7 w-7 lg:w-9 ooops-col-shadow-left pointer-events-none ${
                    showBottomArch ? '-bottom-7 lg:-bottom-10' : 'bottom-0'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`hidden sm:block absolute left-full -top-5 lg:-top-7 w-7 lg:w-9 ooops-col-shadow-right pointer-events-none ${
                    showBottomArch ? '-bottom-7 lg:-bottom-10' : 'bottom-0'
                  }`}
                />
              </>
            )}
            <img
              src={line.logo}
              alt={`Ooops! ${line.name}`}
              className={`h-14 sm:h-16 md:h-[76px] lg:h-[92px] w-auto max-w-[280px] object-contain transition-transform duration-200 ease-out group-hover:scale-110 ${
                idx === 1 ? 'sm:translate-y-1.5' : ''
              }`}
            />
          </div>
        ))}
      </div>

      {/* Signature convex downward white arch overlapping the following media band */}
      {showBottomArch && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 -bottom-[38px] sm:-bottom-[58px] lg:-bottom-[76px] z-20 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="block w-full h-[40px] sm:h-[60px] lg:h-[78px]"
          >
            <path d="M0,0 L1440,0 L1440,8 C1040,86 400,86 0,8 Z" fill="#FFFFFF" />
          </svg>
        </div>
      )}
    </section>
  );
}
