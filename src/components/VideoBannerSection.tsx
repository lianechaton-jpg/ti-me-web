import { Pencil, Trash2 } from 'lucide-react';
import { Lang, LocalizedContent } from '../types/site';
import { SafeImage } from './SafeImage';

interface VideoBannerSectionProps {
  video: LocalizedContent['video'];
  lang: Lang;
  editMode: boolean;
  onPlay: () => void;
  onFocusEditor: () => void;
  onDeleteBlock: () => void;
}

export function VideoBannerSection({
  video,
  lang,
  editMode,
  onPlay,
  onFocusEditor,
  onDeleteBlock,
}: VideoBannerSectionProps) {
  return (
    <section className="relative w-full aspect-[16/9.2] sm:aspect-[16/8.6] lg:aspect-[16/7.6] min-h-[300px] max-h-[780px] overflow-hidden bg-[#2C241E]">
      <SafeImage
        src={video.poster}
        alt={video.posterAlt}
        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
      />

      {/* Subtle warm contrast vignette so the white play ring pops cleanly */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.04)_52%,rgba(0,0,0,0.12)_100%)]"
      />

      <button
        type="button"
        onClick={onPlay}
        aria-label={video.playAriaLabel}
        className="group absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-none"
      >
        <span className="mt-6 sm:mt-8 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full border-[2px] border-white bg-black/15 backdrop-blur-[1px] transition-all duration-200 group-hover:scale-110 group-hover:bg-[var(--brand-accent)]/80 group-hover:border-[var(--brand-accent)] group-focus-visible:ring-4 group-focus-visible:ring-white/60">
          <svg
            viewBox="0 0 28 32"
            className="w-5 h-6 sm:w-6 sm:h-7 ml-1 fill-none stroke-white stroke-[2]"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="3,2 25,16 3,30" />
          </svg>
        </span>
      </button>

      {editMode && (
        <div className="absolute bottom-5 right-6 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={onFocusEditor}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 text-[#233357] text-xs font-display font-bold shadow-md hover:bg-[var(--brand-accent)] hover:text-white transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            {lang === 'hu' ? 'Videó szerkesztése' : 'Edit video'}
          </button>
          <button
            type="button"
            onClick={onDeleteBlock}
            aria-label={lang === 'hu' ? 'Videó blokk törlése' : 'Delete video block'}
            title={lang === 'hu' ? 'Blokk törlése' : 'Delete block'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/95 text-rose-600 shadow-md hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
