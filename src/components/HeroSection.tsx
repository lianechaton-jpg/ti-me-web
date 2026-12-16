import { Image as ImageIcon, Trash2 } from 'lucide-react';
import { Lang, LocalizedContent } from '../types/site';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  hero: LocalizedContent['hero'];
  lang: Lang;
  editMode: boolean;
  onCtaClick: () => void;
  onFocusEditor: () => void;
  onDeleteBlock: () => void;
}

export function HeroSection({
  hero,
  lang,
  editMode,
  onCtaClick,
  onFocusEditor,
  onDeleteBlock,
}: HeroSectionProps) {
  const editableClass = editMode
    ? 'cursor-pointer hover:outline-2 hover:outline-dashed hover:outline-[var(--brand-accent)] hover:outline-offset-4 rounded-md transition-all'
    : '';

  return (
    <section
      id="top"
      className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[650px] xl:min-h-[710px] flex items-center overflow-hidden bg-[#9B8167]"
    >
      <SafeImage
        src={hero.image}
        alt={hero.imageAlt}
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-[70%_center] lg:object-center"
      />

      {/* Soft warm-dark left scrim on mobile/tablet so white text stays crisp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#5D4835]/50 via-[#5D4835]/18 to-transparent lg:from-[#5D4835]/28 lg:via-transparent"
      />

      {/* Top gradient for floating header contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/30 to-transparent"
      />

      {/* Signature soft white bottom fade blending seamlessly into the product band */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 sm:h-52 lg:h-60 bg-gradient-to-t from-white via-white/65 to-transparent"
      />

      {editMode && (
        <div className="absolute top-24 right-6 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={onFocusEditor}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 text-[#233357] text-xs font-display font-bold shadow-md hover:bg-[var(--brand-accent)] hover:text-white transition-colors cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            {lang === 'hu' ? 'Hero szerkesztése' : 'Edit hero'}
          </button>
          <button
            type="button"
            onClick={onDeleteBlock}
            aria-label={lang === 'hu' ? 'Hero blokk törlése' : 'Delete hero block'}
            title={lang === 'hu' ? 'Blokk törlése' : 'Delete block'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/95 text-rose-600 shadow-md hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="relative z-10 max-w-[1220px] w-full mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-32 lg:pb-16">
        <div className="max-w-xl">
          <h1
            onClick={editMode ? onFocusEditor : undefined}
            className={`font-display font-extrabold text-white text-[clamp(2.5rem,5.2vw,4.65rem)] leading-[1.03] tracking-[-0.025em] ooops-hero-text-shadow ${editableClass}`}
          >
            <span className="block">{hero.headlineLine1}</span>
            <span className="block">{hero.headlineLine2}</span>
          </h1>

          <p
            onClick={editMode ? onFocusEditor : undefined}
            className={`mt-4 sm:mt-5 text-white text-[15px] sm:text-[18px] lg:text-[20px] font-medium leading-snug ooops-hero-text-shadow max-w-md ${editableClass}`}
          >
            {hero.subtitle}
          </p>

          <div className="mt-20 sm:mt-28 lg:mt-36">
            <button
              type="button"
              onClick={editMode ? onFocusEditor : onCtaClick}
              className="inline-flex items-center justify-center px-8 sm:px-11 py-3.5 sm:py-4 rounded-full bg-white/50 hover:bg-white/95 backdrop-blur-sm border-[1.5px] border-white text-[var(--brand-accent)] font-display font-bold text-[14px] sm:text-[15.5px] tracking-[0.01em] shadow-[0_6px_24px_rgba(35,51,87,0.12)] transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              {hero.ctaLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
