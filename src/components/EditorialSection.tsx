import { Pencil, Trash2 } from 'lucide-react';
import { Lang, LocalizedContent } from '../types/site';
import { SafeImage } from './SafeImage';

interface EditorialSectionProps {
  editorial: LocalizedContent['editorial'];
  activeFocus: 'magamra' | 'masokra' | null;
  lang: Lang;
  editMode: boolean;
  onChangeFocus: (focus: 'magamra' | 'masokra' | null) => void;
  onOpenArticle: (id: string) => void;
  onFocusEditor: () => void;
  onDeleteBlock: () => void;
}

export function EditorialSection({
  editorial,
  activeFocus,
  lang,
  editMode,
  onChangeFocus,
  onOpenArticle,
  onFocusEditor,
  onDeleteBlock,
}: EditorialSectionProps) {
  const pair = editorial.articles.slice(0, 2);
  const extras = editorial.articles.slice(2);
  const isSingle = pair.length === 1;

  return (
    <section id="figyelem" className="relative bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered two-tone heading matching wireframe */}
        <div className="relative flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1 text-center">
          <h2 className="font-display text-xl sm:text-[26px] md:text-[31px] font-extrabold tracking-[-0.015em] leading-tight text-balance">
            <button
              type="button"
              onClick={() => onChangeFocus(activeFocus === 'magamra' ? null : 'magamra')}
              className={`cursor-pointer transition-opacity text-[var(--brand-navy)] hover:opacity-80 ${
                activeFocus === 'masokra' ? 'opacity-50' : 'opacity-100'
              }`}
            >
              {editorial.headingLeft}
            </button>
            <span aria-hidden="true" className="mx-2 sm:mx-3 text-[var(--brand-navy)]">
              ·
            </span>
            <button
              type="button"
              onClick={() => onChangeFocus(activeFocus === 'masokra' ? null : 'masokra')}
              className={`cursor-pointer transition-opacity text-[var(--brand-accent)] hover:opacity-80 ${
                activeFocus === 'magamra' ? 'opacity-50' : 'opacity-100'
              }`}
            >
              {editorial.headingRight}
            </button>
          </h2>

          {editMode && (
            <div className="sm:absolute sm:right-0 flex items-center gap-2">
              <button
                type="button"
                onClick={onFocusEditor}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2F4F8] text-[#233357] text-xs font-display font-bold hover:bg-[var(--brand-accent)] hover:text-white transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                {lang === 'hu' ? 'Cikkek szerkesztése' : 'Edit articles'}
              </button>
              <button
                type="button"
                onClick={onDeleteBlock}
                aria-label={lang === 'hu' ? 'Figyelem blokk törlése' : 'Delete editorial block'}
                title={lang === 'hu' ? 'Blokk törlése' : 'Delete block'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F2F4F8] text-rose-600 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Primary image pair with shared gentle downward white smile arch */}
        {pair.length > 0 ? (
          <>
            <div className={`relative mt-10 sm:mt-12 lg:mt-14 ${isSingle ? 'max-w-[540px] mx-auto' : ''}`}>
              <div className={`grid grid-cols-1 ${isSingle ? '' : 'md:grid-cols-2'} gap-8 lg:gap-14`}>
                {pair.map((article) => {
                  const dimmed = activeFocus !== null && activeFocus !== article.category;
                  return (
                    <div
                      key={article.id}
                      className={`flex flex-col items-center text-center transition-opacity duration-300 ${
                        dimmed ? 'opacity-55' : 'opacity-100'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => (editMode ? onFocusEditor() : onOpenArticle(article.id))}
                        className="group relative w-full aspect-[4/4.35] overflow-hidden bg-[#EFEAE4] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent)]"
                      >
                        <SafeImage
                          src={article.image}
                          alt={article.imageAlt}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />

                        <svg
                          viewBox="0 0 600 48"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className={`${isSingle ? '' : 'md:hidden'} pointer-events-none absolute inset-x-0 -bottom-px w-full h-8`}
                        >
                          <path d="M0,12 C200,48 400,48 600,12 L600,48 L0,48 Z" fill="#FFFFFF" />
                        </svg>
                      </button>

                      <div className={`${isSingle ? '' : 'md:hidden'} mt-4 pb-2 flex flex-col items-center`}>
                        <p className="font-display text-sm font-extrabold uppercase tracking-[0.04em] text-[var(--brand-accent)]">
                          {article.kicker}
                        </p>
                        <button
                          type="button"
                          onClick={() => (editMode ? onFocusEditor() : onOpenArticle(article.id))}
                          className="mt-0.5 font-display text-lg font-extrabold text-[var(--brand-navy)] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
                        >
                          {article.title}
                        </button>
                        <p className="mt-1 text-sm text-[#4A5568]">{article.subtitle}</p>
                        <div aria-hidden="true" className="mt-4 w-56 h-3 ooops-card-shadow" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {!isSingle && (
                <svg
                  viewBox="0 0 1200 72"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-x-0 -bottom-px w-full h-[46px] lg:h-[62px] z-10"
                >
                  <path d="M0,10 C380,74 820,74 1200,10 L1200,72 L0,72 Z" fill="#FFFFFF" />
                </svg>
              )}
            </div>

            {!isSingle && (
              <div className="hidden md:grid md:grid-cols-2 gap-8 lg:gap-14 mt-5 lg:mt-6">
                {pair.map((article) => {
                  const dimmed = activeFocus !== null && activeFocus !== article.category;
                  return (
                    <div
                      key={`caption-${article.id}`}
                      className={`flex flex-col items-center text-center transition-opacity duration-300 ${
                        dimmed ? 'opacity-55' : 'opacity-100'
                      }`}
                    >
                      <p className="font-display text-[15px] lg:text-[17px] font-extrabold uppercase tracking-[0.03em] text-[var(--brand-accent)]">
                        {article.kicker}
                      </p>
                      <button
                        type="button"
                        onClick={() => (editMode ? onFocusEditor() : onOpenArticle(article.id))}
                        className="mt-0.5 font-display text-[17px] lg:text-[20px] font-extrabold text-[var(--brand-navy)] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
                      >
                        {article.title}
                      </button>
                      <p className="mt-1 text-[13.5px] lg:text-[15px] text-[#4A5568] max-w-sm">
                        {article.subtitle}
                      </p>
                      <div aria-hidden="true" className="mt-5 w-72 lg:w-88 h-3.5 ooops-card-shadow" />
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          editMode && (
            <p className="mt-8 text-center text-sm text-[#6B768F]">
              {lang === 'hu'
                ? 'Nincs megjeleníthető cikk. Adj hozzá újat a szerkesztőben, vagy töröld a blokkot.'
                : 'No articles yet. Add one in the editor or delete this block.'}
            </p>
          )
        )}

        {/* Optional extra articles added by the user in Edit mode */}
        {extras.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#233357]/10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
            {extras.map((article) => (
              <article key={article.id} className="flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => (editMode ? onFocusEditor() : onOpenArticle(article.id))}
                  className="group w-full aspect-[4/3] overflow-hidden bg-[#EFEAE4] cursor-pointer"
                >
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </button>
                <p className="mt-4 font-display text-sm font-extrabold uppercase tracking-[0.03em] text-[var(--brand-accent)]">
                  {article.kicker}
                </p>
                <button
                  type="button"
                  onClick={() => (editMode ? onFocusEditor() : onOpenArticle(article.id))}
                  className="mt-0.5 font-display text-lg font-extrabold text-[var(--brand-navy)] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
                >
                  {article.title}
                </button>
                <p className="mt-1 text-sm text-[#4A5568]">{article.subtitle}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
