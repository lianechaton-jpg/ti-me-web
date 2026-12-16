import { Pencil, Trash2 } from 'lucide-react';
import { Lang, LocalizedContent, SocialLinks } from '../types/site';
import { SafeImage } from './SafeImage';
import { InstagramTileBadge } from './SocialIcons';
import { isSafeHref } from '../utils/media';

interface StripAndFooterProps {
  content: LocalizedContent;
  socialLinks: SocialLinks;
  lang: Lang;
  editMode: boolean;
  showStrip: boolean;
  showFooter: boolean;
  onOpenStripItem: (index: number) => void;
  onOpenAbout: () => void;
  onGoProducts: () => void;
  onGoCare: () => void;
  onOpenPromotions: () => void;
  onOpenContact: () => void;
  onOpenLegal: (key: 'privacy' | 'legal' | 'terms') => void;
  onFocusEditor: (section: 'strip' | 'footer') => void;
  onDeleteStrip: () => void;
  onDeleteFooter: () => void;
}

export function StripAndFooter({
  content,
  socialLinks,
  lang,
  editMode,
  showStrip,
  showFooter,
  onOpenStripItem,
  onOpenAbout,
  onGoProducts,
  onGoCare,
  onOpenPromotions,
  onOpenContact,
  onOpenLegal,
  onFocusEditor,
  onDeleteStrip,
  onDeleteFooter,
}: StripAndFooterProps) {
  const visibleStrip = showStrip && content.strip.length > 0;
  const stripCols =
    content.strip.length === 1
      ? 'grid-cols-1'
      : content.strip.length === 2
        ? 'grid-cols-2'
        : content.strip.length === 3
          ? 'grid-cols-1 sm:grid-cols-3'
          : 'grid-cols-2 lg:grid-cols-4';

  return (
    <>
      {/* Edge-to-edge photo strip */}
      {visibleStrip && (
        <section aria-label="Instagram" className="relative w-full">
          {editMode && (
            <div className="absolute top-4 right-5 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onFocusEditor('strip')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#233357] text-xs font-display font-bold shadow-md hover:bg-[var(--brand-accent)] hover:text-white transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                {lang === 'hu' ? 'Sáv szerkesztése' : 'Edit strip'}
              </button>
              <button
                type="button"
                onClick={onDeleteStrip}
                aria-label={lang === 'hu' ? 'Képsáv blokk törlése' : 'Delete photo strip'}
                title={lang === 'hu' ? 'Blokk törlése' : 'Delete block'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/95 text-rose-600 shadow-md hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className={`grid ${stripCols} gap-0`}>
            {content.strip.slice(0, 4).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => (editMode ? onFocusEditor('strip') : onOpenStripItem(idx))}
                aria-label={item.caption || item.alt}
                className="group relative aspect-square w-full overflow-hidden bg-[#ECE6DE] cursor-pointer focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--brand-accent)]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.06]"
                />
                {item.showInstagramBadge && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
                  >
                    <InstagramTileBadge className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11" />
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#151B33]/0 group-hover:bg-[#151B33]/22 transition-colors duration-200"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Thin white separator matching wireframe */}
      {visibleStrip && showFooter && <div aria-hidden="true" className="h-2.5 sm:h-3.5 bg-white" />}

      {/* 2-row deep navy gradient footer */}
      {showFooter && (
      <footer className="relative ooops-footer-bg text-white">
        {editMode && (
          <div className="absolute top-4 right-5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onFocusEditor('footer')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#233357] text-xs font-display font-bold shadow cursor-pointer hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" />
              {lang === 'hu' ? 'Lábléc szerkesztése' : 'Edit footer'}
            </button>
            <button
              type="button"
              onClick={onDeleteFooter}
              aria-label={lang === 'hu' ? 'Lábléc blokk törlése' : 'Delete footer'}
              title={lang === 'hu' ? 'Blokk törlése' : 'Delete block'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-rose-600 shadow hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 pt-12 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-11">
          {/* Primary centered uppercase nav */}
          <nav
            aria-label={lang === 'hu' ? 'Lábléc navigáció' : 'Footer navigation'}
            className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 md:gap-x-16 gap-y-4 font-display text-sm sm:text-base lg:text-[18px] font-extrabold tracking-[0.04em]"
          >
            <button
              type="button"
              onClick={onOpenAbout}
              className="whitespace-nowrap hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
            >
              {content.nav.footerAbout}
            </button>
            <button
              type="button"
              onClick={onGoProducts}
              className="whitespace-nowrap hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
            >
              {content.nav.footerProducts}
            </button>
            <button
              type="button"
              onClick={onGoCare}
              className="whitespace-nowrap hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
            >
              {content.nav.footerCare}
            </button>
            <button
              type="button"
              onClick={onOpenPromotions}
              className="whitespace-nowrap hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
            >
              {content.nav.footerPromotions}
            </button>
          </nav>

          {/* Bottom row: copyright · legal links · Vajda papír logo */}
          <div className="mt-12 sm:mt-14 lg:mt-16 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left leading-snug shrink-0">
              <p className="font-display text-sm sm:text-[15px] font-extrabold tracking-[0.01em]">
                {content.footer.brand}
              </p>
              <p className="text-[11px] sm:text-xs text-white/75 mt-0.5">
                {content.footer.copyright}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-xs sm:text-[13px] text-white/90 text-center">
              <button
                type="button"
                onClick={onOpenContact}
                className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
              >
                {content.footer.linkContact}
              </button>
              <span aria-hidden="true" className="text-white/50">
                ·
              </span>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
              >
                {content.footer.linkPrivacy}
              </button>
              <span aria-hidden="true" className="text-white/50">
                ·
              </span>
              <button
                type="button"
                onClick={() => onOpenLegal('legal')}
                className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
              >
                {content.footer.linkLegal}
              </button>
              <span aria-hidden="true" className="text-white/50">
                ·
              </span>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
              >
                {content.footer.linkTerms}
              </button>
            </div>

            <a
              href={isSafeHref(socialLinks.vajdaUrl)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vajda papír"
              className="shrink-0 hover:opacity-85 transition-opacity"
            >
              <img
                src="/assets/ooops/logo-vajda.png"
                alt="Vajda papír"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </a>
          </div>
        </div>
      </footer>
      )}
    </>
  );
}
