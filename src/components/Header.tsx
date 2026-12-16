import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Lang, LocalizedContent, SocialLinks, SocialPlatform } from '../types/site';
import { HeaderMailIcon, HeaderSocialCircle } from './SocialIcons';
import { isSafeHref } from '../utils/media';

interface HeaderProps {
  content: LocalizedContent;
  socialLinks: SocialLinks;
  lang: Lang;
  editMode: boolean;
  solid?: boolean;
  onToggleLang: (lang: Lang) => void;
  onOpenAbout: () => void;
  onGoProducts: () => void;
  onGoCare: (focus: 'magamra' | 'masokra') => void;
  onOpenPromotions: () => void;
  onOpenContact: () => void;
  onSelectSocial: (platform: SocialPlatform) => void;
  onFocusEditor: () => void;
}

const PLATFORMS: Array<{ id: SocialPlatform; label: string }> = [
  { id: 'facebook', label: 'Facebook' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'tiktok', label: 'Tik-Tok' },
  { id: 'youtube', label: 'YouTube' },
];

export function Header({
  content,
  socialLinks,
  lang,
  editMode,
  solid = false,
  onToggleLang,
  onOpenAbout,
  onGoProducts,
  onGoCare,
  onOpenPromotions,
  onOpenContact,
  onSelectSocial,
  onFocusEditor,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const editHint = editMode
    ? 'outline-1 outline-dashed outline-[var(--brand-accent)]/70 rounded px-1 -mx-1'
    : '';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        solid || scrolled || mobileOpen
          ? 'bg-[var(--brand-dark)]/95 backdrop-blur-md shadow-sm'
          : 'bg-gradient-to-b from-black/28 via-black/10 to-transparent'
      }`}
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 h-16 lg:h-[78px] flex items-center justify-between gap-4 xl:gap-6">
        <a
          href="#top"
          aria-label="Ooops! kezdőlap"
          onClick={(e) => {
            if (editMode) {
              e.preventDefault();
              onFocusEditor();
            }
          }}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-white rounded"
        >
          <img
            src="/assets/ooops/logo-ooops.png"
            alt="Ooops!"
            className="h-11 sm:h-12 lg:h-[58px] w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.22)]"
          />
        </a>

        <nav
          aria-label={lang === 'hu' ? 'Fő navigáció' : 'Main navigation'}
          className={`hidden lg:flex items-center gap-4 xl:gap-6 font-display text-[12.5px] xl:text-[13.5px] font-bold tracking-[0.005em] text-white ooops-nav-text-shadow ${editHint}`}
        >
          <button
            type="button"
            onClick={() => (editMode ? onFocusEditor() : onOpenAbout())}
            className="whitespace-nowrap shrink-0 hover:text-[var(--brand-accent)] transition-colors cursor-pointer py-2"
          >
            {content.nav.about}
          </button>
          <button
            type="button"
            onClick={() => (editMode ? onFocusEditor() : onGoProducts())}
            className="whitespace-nowrap shrink-0 text-[var(--brand-accent)] hover:opacity-85 transition-opacity cursor-pointer py-2"
          >
            {content.nav.products}
          </button>
          <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <button
              type="button"
              onClick={() => (editMode ? onFocusEditor() : onGoCare('magamra'))}
              className="whitespace-nowrap shrink-0 hover:text-[var(--brand-accent)] transition-colors cursor-pointer py-2"
            >
              {content.nav.careSelf}
            </button>
            <span aria-hidden="true" className="opacity-85">
              ·
            </span>
            <button
              type="button"
              onClick={() => (editMode ? onFocusEditor() : onGoCare('masokra'))}
              className="whitespace-nowrap shrink-0 hover:text-[var(--brand-accent)] transition-colors cursor-pointer py-2"
            >
              {content.nav.careOthers}
            </button>
          </div>
          <button
            type="button"
            onClick={() => (editMode ? onFocusEditor() : onOpenPromotions())}
            className="whitespace-nowrap shrink-0 hover:text-[var(--brand-accent)] transition-colors cursor-pointer py-2"
          >
            {content.nav.promotions}
          </button>
        </nav>

        <div className="hidden lg:flex items-center gap-3 xl:gap-3.5 shrink-0">
          <span aria-hidden="true" className="h-5 w-px bg-white/45" />
          <div className="flex items-center gap-1 font-display text-[12px] font-bold text-white ooops-nav-text-shadow">
            <button
              type="button"
              onClick={() => onToggleLang('hu')}
              aria-pressed={lang === 'hu'}
              className={`cursor-pointer px-0.5 py-1 transition-opacity ${
                lang === 'hu' ? 'opacity-100 underline underline-offset-4' : 'opacity-70 hover:opacity-100'
              }`}
            >
              HU
            </button>
            <span aria-hidden="true" className="opacity-75">
              /
            </span>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer px-0.5 py-1 transition-opacity ${
                lang === 'en' ? 'opacity-100 underline underline-offset-4' : 'opacity-70 hover:opacity-100'
              }`}
            >
              EN
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenContact}
              aria-label={content.footer.linkContact}
              className="hover:scale-110 transition-transform cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-white"
            >
              <HeaderMailIcon className="w-[21px] h-[21px]" />
            </button>
            {PLATFORMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectSocial(p.id)}
                aria-label={p.label}
                className="hover:scale-110 transition-transform cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-white"
              >
                <HeaderSocialCircle platform={p.id} className="w-[21px] h-[21px]" />
              </button>
            ))}
          </div>

          <a
            href={isSafeHref(socialLinks.vajdaUrl)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vajda Papír"
            className="ml-0.5 shrink-0 hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-white rounded"
          >
            <img
              src="/assets/ooops/logo-vp-mark.png"
              alt="Vajda Papír"
              className="h-7 xl:h-8 w-auto object-contain"
            />
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleLang(lang === 'hu' ? 'en' : 'hu')}
            className="font-display text-xs font-bold text-white px-2.5 py-1.5 rounded-full border border-white/40 cursor-pointer"
          >
            {lang === 'hu' ? 'EN' : 'HU'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            aria-expanded={mobileOpen}
            className="w-11 h-11 flex items-center justify-center text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[var(--brand-dark)] border-t border-white/10 px-6 py-5 space-y-1 text-white font-display">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAbout();
            }}
            className="block w-full text-left py-3 text-base font-bold border-b border-white/10 cursor-pointer"
          >
            {content.nav.about}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGoProducts();
            }}
            className="block w-full text-left py-3 text-base font-bold text-[var(--brand-accent)] border-b border-white/10 cursor-pointer"
          >
            {content.nav.products}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGoCare('magamra');
            }}
            className="block w-full text-left py-3 text-base font-bold border-b border-white/10 cursor-pointer"
          >
            {content.nav.careSelf}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGoCare('masokra');
            }}
            className="block w-full text-left py-3 text-base font-bold border-b border-white/10 cursor-pointer"
          >
            {content.nav.careOthers}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPromotions();
            }}
            className="block w-full text-left py-3 text-base font-bold border-b border-white/10 cursor-pointer"
          >
            {content.nav.promotions}
          </button>
          <div className="pt-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                aria-label={content.footer.linkContact}
                className="cursor-pointer"
              >
                <HeaderMailIcon className="w-7 h-7" />
              </button>
              {PLATFORMS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSelectSocial(p.id);
                  }}
                  aria-label={p.label}
                  className="cursor-pointer"
                >
                  <HeaderSocialCircle platform={p.id} className="w-7 h-7" />
                </button>
              ))}
            </div>
            <img src="/assets/ooops/logo-vp-mark.png" alt="Vajda Papír" className="h-7 w-auto" />
          </div>
        </div>
      )}
    </header>
  );
}
