import { useMemo } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { Lang, LocalizedContent, SocialPlatform } from '../types/site';
import { SafeImage } from './SafeImage';
import { SocialOutlineEmblem } from './SocialIcons';

interface SocialSectionProps {
  social: LocalizedContent['social'];
  activePlatform: SocialPlatform;
  lang: Lang;
  editMode: boolean;
  onChangePlatform: (platform: SocialPlatform) => void;
  onOpenPost: (index: number) => void;
  onFocusEditor: () => void;
  onDeleteBlock: () => void;
}

const PLATFORM_ORDER: SocialPlatform[] = ['facebook', 'instagram', 'tiktok', 'youtube'];

export function SocialSection({
  social,
  activePlatform,
  lang,
  editMode,
  onChangePlatform,
  onOpenPost,
  onFocusEditor,
  onDeleteBlock,
}: SocialSectionProps) {
  // Keep original wireframe order for Facebook (default); reorder matching posts first for other tabs
  const orderedPosts = useMemo(() => {
    const indexed = social.posts.map((post, originalIndex) => ({ post, originalIndex }));
    if (activePlatform === 'facebook') return indexed;
    return [
      ...indexed.filter((entry) => entry.post.platform === activePlatform),
      ...indexed.filter((entry) => entry.post.platform !== activePlatform),
    ];
  }, [social.posts, activePlatform]);

  const gridCols =
    orderedPosts.length === 1
      ? 'grid-cols-1'
      : orderedPosts.length === 2
        ? 'grid-cols-2'
        : orderedPosts.length === 3
          ? 'grid-cols-1 sm:grid-cols-3'
          : 'grid-cols-2 lg:grid-cols-4';

  return (
    <section
      id="kozosseg"
      className="relative bg-[var(--brand-dark)] mt-2.5 sm:mt-3.5 overflow-hidden"
    >
      {/* Top tab bar */}
      <div className="relative z-20 max-w-[1100px] mx-auto px-5 pt-11 pb-10 sm:pt-14 sm:pb-12 flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 md:gap-x-14 gap-y-3">
        {PLATFORM_ORDER.map((platform) => {
          const isActive = activePlatform === platform;
          return (
            <button
              key={platform}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangePlatform(platform)}
              className={`font-display text-base sm:text-xl md:text-[23px] font-extrabold tracking-[0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded ${
                isActive
                  ? 'text-[var(--brand-accent)]'
                  : 'text-white hover:text-[var(--brand-accent)]/85'
              }`}
            >
              {social.tabs[platform]}
            </button>
          );
        })}

        {editMode && (
          <div className="sm:absolute sm:right-6 sm:top-6 flex items-center gap-2">
            <button
              type="button"
              onClick={onFocusEditor}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#233357] text-xs font-display font-bold shadow cursor-pointer hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" />
              {lang === 'hu' ? 'Galéria szerkesztése' : 'Edit feed'}
            </button>
            <button
              type="button"
              onClick={onDeleteBlock}
              aria-label={lang === 'hu' ? 'Közösségi blokk törlése' : 'Delete social block'}
              title={lang === 'hu' ? 'Blokk törlése' : 'Delete block'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-rose-600 shadow hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Seamless mosaic grid */}
      <div className="relative w-full">
        <div className={`grid ${gridCols} gap-0`}>
          {orderedPosts.slice(0, 8).map(({ post, originalIndex }, displayIdx) => (
            <button
              key={`${activePlatform}-${post.id}-${displayIdx}`}
              type="button"
              onClick={() => (editMode ? onFocusEditor() : onOpenPost(originalIndex))}
              aria-label={post.caption || post.alt}
              className="group relative aspect-[1/0.92] w-full overflow-hidden bg-[#1D2440] cursor-pointer focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--brand-accent)]"
            >
              <SafeImage
                src={post.image}
                alt={post.alt}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.06]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#151B33]/0 group-hover:bg-[#151B33]/25 transition-colors duration-200"
              />
              <span className="sr-only">{post.caption}</span>
            </button>
          ))}
        </div>

        {/* Smooth top navy fade melting top row of photos into the dark header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[46%] sm:h-[50%] bg-gradient-to-b from-[var(--brand-dark)] via-[var(--brand-dark)]/65 to-transparent z-10"
        />

        {/* Centered thin white outlined platform emblem (f / Instagram / TikTok / YouTube) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center pb-4 sm:pb-8"
        >
          <SocialOutlineEmblem
            platform={activePlatform}
            className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 drop-shadow-[0_6px_22px_rgba(0,0,0,0.28)] transition-transform duration-300"
          />
        </div>

        {/* Signature upward white arch rising into the Figyelem editorial section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-20 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="block w-full h-[38px] sm:h-[60px] lg:h-[86px]"
          >
            <path d="M0,90 C440,6 1000,6 1440,90 L1440,96 L0,96 Z" fill="#FFFFFF" />
          </svg>
        </div>
      </div>
    </section>
  );
}
