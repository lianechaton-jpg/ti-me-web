import { ChangeEvent, useRef, useState } from 'react';
import {
  ChevronDown,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  EditorSectionId,
  Lang,
  LocalizedContent,
  PageBlockId,
  SiteContent,
} from '../types/site';
import { DEFAULT_SITE_CONTENT } from '../data/defaultContent';
import { ImageField } from './ImageField';

interface EditorDrawerProps {
  open: boolean;
  activeSection: EditorSectionId;
  lang: Lang;
  content: SiteContent;
  saveStatus: 'idle' | 'saved' | 'quota';
  onCloseDrawer: () => void;
  onExitEditMode: () => void;
  onChangeSection: (section: EditorSectionId) => void;
  onChangeLang: (lang: Lang) => void;
  onUpdate: (updater: (prev: SiteContent) => SiteContent) => void;
  onDeleteBlock: (blockId: PageBlockId) => void;
  onRestoreBlock: (blockId: PageBlockId) => void;
  onRestoreAllBlocks: () => void;
  onReset: () => void;
}

const SECTIONS: Array<{ id: EditorSectionId; label: string; blockId?: PageBlockId }> = [
  { id: 'hero', label: 'Hero fejléc', blockId: 'hero' },
  { id: 'theme', label: 'Színek és linkek' },
  { id: 'header', label: 'Menüpontok' },
  { id: 'products', label: 'Termékcsaládok', blockId: 'products' },
  { id: 'video', label: 'Videó banner', blockId: 'video' },
  { id: 'social', label: 'Közösségi rács (4×2)', blockId: 'social' },
  { id: 'editorial', label: 'Figyelem cikkek', blockId: 'editorial' },
  { id: 'strip', label: 'Alsó képsáv', blockId: 'strip' },
  { id: 'pages', label: 'Rólunk, Promóciók, Kapcsolat' },
  { id: 'footer', label: 'Lábléc', blockId: 'footer' },
];

export function EditorDrawer({
  open,
  activeSection,
  lang,
  content,
  saveStatus,
  onCloseDrawer,
  onExitEditMode,
  onChangeSection,
  onChangeLang,
  onUpdate,
  onDeleteBlock,
  onRestoreBlock,
  onRestoreAllBlocks,
  onReset,
}: EditorDrawerProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const loc = content[lang];
  const defLoc = DEFAULT_SITE_CONTENT[lang];

  const updateLoc = (fn: (prev: LocalizedContent) => LocalizedContent) => {
    onUpdate((prev) => ({ ...prev, [lang]: fn(prev[lang]) }));
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ooops-weboldal-tartalom.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<SiteContent>;
      if (!parsed.hu || !parsed.en || !parsed.theme) {
        throw new Error('invalid');
      }
      onUpdate(() => ({
        hiddenBlocks: Array.isArray(parsed.hiddenBlocks) ? parsed.hiddenBlocks : [],
        theme: parsed.theme!,
        socialLinks: parsed.socialLinks ?? DEFAULT_SITE_CONTENT.socialLinks,
        hu: parsed.hu!,
        en: parsed.en!,
      }));
    } catch {
      setImportError('Érvénytelen JSON fájl.');
    }
    e.target.value = '';
  };

  const inputCls =
    'w-full rounded-lg border border-[#233357]/18 px-3 py-2 text-xs text-[#1F2C4A] focus:outline-none focus:border-[var(--brand-accent)] bg-white';
  const labelCls = 'block text-[11px] font-display font-bold text-[#233357] mb-1';

  return (
    <aside
      aria-label="Tartalomszerkesztő"
      className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[390px] bg-white text-[#233357] shadow-[-12px_0_40px_rgba(16,22,43,0.22)] border-l border-[#233357]/12 flex flex-col"
    >
      {/* Top header */}
      <div className="px-5 py-4 bg-[#151B33] text-white flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-sm font-extrabold tracking-[0.01em]">
            Oldal szerkesztése
          </h2>
          <p className="text-[11px] text-white/75 mt-0.5">
            {saveStatus === 'saved'
              ? 'Változtatások mentve a böngészőben'
              : saveStatus === 'quota'
                ? 'A képek túl nagyok a helyi mentéshez — exportálj JSON-t'
                : 'Minden módosítás azonnal látható'}
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseDrawer}
          aria-label="Panel elrejtése"
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Language selector */}
      <div className="px-5 py-2.5 bg-[#F6F8FC] border-b border-[#233357]/10 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#51607D]">Szerkesztett nyelv:</span>
        <div className="inline-flex rounded-lg bg-white p-0.5 border border-[#233357]/12">
          {(['hu', 'en'] as Lang[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onChangeLang(code)}
              className={`px-3 py-1 rounded-md font-display text-xs font-bold uppercase cursor-pointer transition-colors ${
                lang === code ? 'bg-[var(--brand-accent)] text-white' : 'text-[#4B5873] hover:text-[#233357]'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* Deleted blocks recovery banner */}
      {content.hiddenBlocks.length > 0 && (
        <div className="px-5 py-3 bg-rose-50/80 border-b border-rose-200/70 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[11px] font-extrabold text-rose-700">
              Törölt blokkok ({content.hiddenBlocks.length})
            </span>
            <button
              type="button"
              onClick={onRestoreAllBlocks}
              className="text-[11px] font-display font-bold text-rose-700 hover:underline cursor-pointer"
            >
              Összes visszaállítása
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {content.hiddenBlocks.map((blockId) => {
              const label = SECTIONS.find((s) => s.blockId === blockId)?.label ?? blockId;
              return (
                <button
                  key={blockId}
                  type="button"
                  onClick={() => onRestoreBlock(blockId)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-rose-200 text-[11px] font-semibold text-[#233357] hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Accordion section editor */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#233357]/10">
        {SECTIONS.map((sec) => {
          const isOpen = activeSection === sec.id;
          const isHidden = sec.blockId ? content.hiddenBlocks.includes(sec.blockId) : false;
          return (
            <div key={sec.id}>
              <div
                className={`flex items-center justify-between transition-colors ${
                  isOpen
                    ? 'bg-[#FDF2F8] text-[var(--brand-accent)]'
                    : isHidden
                      ? 'bg-[#F8F9FB] text-[#7A859C]'
                      : 'hover:bg-[#FAFBFD] text-[#233357]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onChangeSection(sec.id)}
                  aria-expanded={isOpen}
                  className="flex-1 px-5 py-3.5 flex items-center gap-2 text-left font-display text-xs font-extrabold cursor-pointer min-w-0"
                >
                  <span className={`truncate ${isHidden ? 'line-through opacity-75' : ''}`}>
                    {sec.label}
                  </span>
                </button>
                <div className="pr-3 flex items-center gap-1 shrink-0">
                  {sec.blockId &&
                    (isHidden ? (
                      <button
                        type="button"
                        onClick={() => onRestoreBlock(sec.blockId!)}
                        title="Blokk visszaállítása"
                        aria-label={`${sec.label} visszaállítása`}
                        className="px-2 py-1 rounded-md text-[11px] font-display font-bold text-[var(--brand-accent)] hover:bg-white cursor-pointer"
                      >
                        Visszaállít
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onDeleteBlock(sec.blockId!)}
                        title="Blokk törlése"
                        aria-label={`${sec.label} törlése`}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-[#7A859C] hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  <button
                    type="button"
                    onClick={() => onChangeSection(sec.id)}
                    aria-label={isOpen ? 'Összecsukás' : 'Kinyitás'}
                    className="w-7 h-7 rounded-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="px-5 py-4 space-y-4 bg-white">
                  {sec.id === 'hero' && (
                    <>
                      <label className="block">
                        <span className={labelCls}>Főcím — 1. sor</span>
                        <input
                          className={inputCls}
                          value={loc.hero.headlineLine1}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              hero: { ...p.hero, headlineLine1: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <label className="block">
                        <span className={labelCls}>Főcím — 2. sor</span>
                        <input
                          className={inputCls}
                          value={loc.hero.headlineLine2}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              hero: { ...p.hero, headlineLine2: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <label className="block">
                        <span className={labelCls}>Alcím</span>
                        <input
                          className={inputCls}
                          value={loc.hero.subtitle}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              hero: { ...p.hero, subtitle: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <label className="block">
                        <span className={labelCls}>Gomb felirata</span>
                        <input
                          className={inputCls}
                          value={loc.hero.ctaLabel}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              hero: { ...p.hero, ctaLabel: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <ImageField
                        label="Hero háttérkép"
                        value={loc.hero.image}
                        defaultValue={defLoc.hero.image}
                        onChange={(img) =>
                          onUpdate((p) => ({
                            ...p,
                            hu: { ...p.hu, hero: { ...p.hu.hero, image: img } },
                            en: { ...p.en, hero: { ...p.en.hero, image: img } },
                          }))
                        }
                      />
                    </>
                  )}

                  {sec.id === 'theme' && (
                    <>
                      <div className="grid grid-cols-3 gap-3">
                        <label className="block">
                          <span className={labelCls}>Kiemelő szín</span>
                          <input
                            type="color"
                            value={content.theme.accent}
                            onChange={(e) =>
                              onUpdate((p) => ({
                                ...p,
                                theme: { ...p.theme, accent: e.target.value },
                              }))
                            }
                            className="w-full h-9 rounded-lg border border-[#233357]/18 cursor-pointer"
                          />
                        </label>
                        <label className="block">
                          <span className={labelCls}>Márkakék</span>
                          <input
                            type="color"
                            value={content.theme.navy}
                            onChange={(e) =>
                              onUpdate((p) => ({
                                ...p,
                                theme: { ...p.theme, navy: e.target.value },
                              }))
                            }
                            className="w-full h-9 rounded-lg border border-[#233357]/18 cursor-pointer"
                          />
                        </label>
                        <label className="block">
                          <span className={labelCls}>Sötét háttér</span>
                          <input
                            type="color"
                            value={content.theme.dark}
                            onChange={(e) =>
                              onUpdate((p) => ({
                                ...p,
                                theme: { ...p.theme, dark: e.target.value },
                              }))
                            }
                            className="w-full h-9 rounded-lg border border-[#233357]/18 cursor-pointer"
                          />
                        </label>
                      </div>
                      {(['facebook', 'instagram', 'tiktok', 'youtube', 'vajdaUrl'] as const).map(
                        (key) => (
                          <label key={key} className="block">
                            <span className={labelCls}>
                              {key === 'vajdaUrl' ? 'Vajda Papír URL' : `${key.toUpperCase()} URL`}
                            </span>
                            <input
                              className={inputCls}
                              value={content.socialLinks[key]}
                              onChange={(e) =>
                                onUpdate((p) => ({
                                  ...p,
                                  socialLinks: { ...p.socialLinks, [key]: e.target.value },
                                }))
                              }
                            />
                          </label>
                        )
                      )}
                    </>
                  )}

                  {sec.id === 'header' && (
                    <>
                      {(
                        [
                          ['about', '1. menüpont (Rólunk)'],
                          ['products', '2. menüpont (Termékek)'],
                          ['careSelf', '3. menüpont bal (Figyelem magamra)'],
                          ['careOthers', '3. menüpont jobb (Figyelem másokra)'],
                          ['promotions', '4. menüpont (Promóciók)'],
                        ] as const
                      ).map(([key, label]) => (
                        <label key={key} className="block">
                          <span className={labelCls}>{label}</span>
                          <input
                            className={inputCls}
                            value={loc.nav[key]}
                            onChange={(e) =>
                              updateLoc((p) => ({ ...p, nav: { ...p.nav, [key]: e.target.value } }))
                            }
                          />
                        </label>
                      ))}
                    </>
                  )}

                  {sec.id === 'products' && (
                    <div className="space-y-3">
                      {loc.productLines.map((line, idx) => (
                        <div
                          key={line.id}
                          className="p-3 rounded-xl bg-[#FAFBFD] border border-[#233357]/10 space-y-2.5"
                        >
                          <label className="block">
                            <span className={labelCls}>{idx + 1}. logó neve (alt szöveg)</span>
                            <input
                              className={inputCls}
                              value={line.name}
                              onChange={(e) =>
                                onUpdate((p) => ({
                                  ...p,
                                  hu: {
                                    ...p.hu,
                                    productLines: p.hu.productLines.map((l) =>
                                      l.id === line.id ? { ...l, name: e.target.value } : l
                                    ),
                                  },
                                  en: {
                                    ...p.en,
                                    productLines: p.en.productLines.map((l) =>
                                      l.id === line.id ? { ...l, name: e.target.value } : l
                                    ),
                                  },
                                }))
                              }
                            />
                          </label>
                          <ImageField
                            label="Logó képe"
                            value={line.logo}
                            defaultValue={defLoc.productLines[idx]?.logo}
                            onChange={(img) =>
                              onUpdate((p) => ({
                                ...p,
                                hu: {
                                  ...p.hu,
                                  productLines: p.hu.productLines.map((l) =>
                                    l.id === line.id ? { ...l, logo: img } : l
                                  ),
                                },
                                en: {
                                  ...p.en,
                                  productLines: p.en.productLines.map((l) =>
                                    l.id === line.id ? { ...l, logo: img } : l
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.id === 'video' && (
                    <>
                      <label className="block">
                        <span className={labelCls}>Videó címe</span>
                        <input
                          className={inputCls}
                          value={loc.video.title}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              video: { ...p.video, title: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <label className="block">
                        <span className={labelCls}>YouTube / Vimeo / MP4 link (opcionális)</span>
                        <input
                          className={inputCls}
                          value={loc.video.videoUrl}
                          placeholder="https://www.youtube.com/watch?v=..."
                          onChange={(e) =>
                            onUpdate((p) => ({
                              ...p,
                              hu: { ...p.hu, video: { ...p.hu.video, videoUrl: e.target.value } },
                              en: { ...p.en, video: { ...p.en.video, videoUrl: e.target.value } },
                            }))
                          }
                        />
                      </label>
                      <ImageField
                        label="Borítókép"
                        value={loc.video.poster}
                        defaultValue={defLoc.video.poster}
                        onChange={(img) =>
                          onUpdate((p) => ({
                            ...p,
                            hu: { ...p.hu, video: { ...p.hu.video, poster: img } },
                            en: { ...p.en, video: { ...p.en.video, poster: img } },
                          }))
                        }
                      />
                    </>
                  )}

                  {sec.id === 'social' && (
                    <div className="space-y-3">
                      {loc.social.posts.map((post, idx) => (
                        <div
                          key={post.id}
                          className="p-3 rounded-xl bg-[#FAFBFD] border border-[#233357]/10 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-[11px] font-bold text-[var(--brand-accent)]">
                              {idx + 1}. csempe
                            </span>
                            {loc.social.posts.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdate((p) => ({
                                    ...p,
                                    hu: {
                                      ...p.hu,
                                      social: {
                                        ...p.hu.social,
                                        posts: p.hu.social.posts.filter((_, i) => i !== idx),
                                      },
                                    },
                                    en: {
                                      ...p.en,
                                      social: {
                                        ...p.en.social,
                                        posts: p.en.social.posts.filter((_, i) => i !== idx),
                                      },
                                    },
                                  }))
                                }
                                aria-label="Csempe törlése"
                                className="text-[#6B768F] hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <ImageField
                            label="Kép"
                            value={post.image}
                            defaultValue={defLoc.social.posts[idx]?.image}
                            onChange={(img) =>
                              onUpdate((p) => ({
                                ...p,
                                hu: {
                                  ...p.hu,
                                  social: {
                                    ...p.hu.social,
                                    posts: p.hu.social.posts.map((x, i) =>
                                      i === idx ? { ...x, image: img } : x
                                    ),
                                  },
                                },
                                en: {
                                  ...p.en,
                                  social: {
                                    ...p.en.social,
                                    posts: p.en.social.posts.map((x, i) =>
                                      i === idx ? { ...x, image: img } : x
                                    ),
                                  },
                                },
                              }))
                            }
                          />
                          <textarea
                            rows={2}
                            className={inputCls}
                            value={post.caption}
                            placeholder="Bejegyzés szövege"
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                social: {
                                  ...p.social,
                                  posts: p.social.posts.map((x, i) =>
                                    i === idx ? { ...x, caption: e.target.value } : x
                                  ),
                                },
                              }))
                            }
                          />
                          <input
                            className={inputCls}
                            value={post.url}
                            placeholder="Bejegyzés URL"
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                social: {
                                  ...p.social,
                                  posts: p.social.posts.map((x, i) =>
                                    i === idx ? { ...x, url: e.target.value } : x
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.id === 'editorial' && (
                    <div className="space-y-4">
                      <label className="block">
                        <span className={labelCls}>Szekció cím (bal, kék)</span>
                        <input
                          className={inputCls}
                          value={loc.editorial.headingLeft}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              editorial: { ...p.editorial, headingLeft: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <label className="block">
                        <span className={labelCls}>Szekció cím (jobb, magenta)</span>
                        <input
                          className={inputCls}
                          value={loc.editorial.headingRight}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              editorial: { ...p.editorial, headingRight: e.target.value },
                            }))
                          }
                        />
                      </label>
                      {loc.editorial.articles.map((art, idx) => (
                        <div
                          key={art.id}
                          className="p-3 rounded-xl bg-[#FAFBFD] border border-[#233357]/10 space-y-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-[11px] font-bold text-[var(--brand-accent)]">
                              {idx + 1}. cikk
                            </span>
                            {loc.editorial.articles.length > 0 && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateLoc((p) => ({
                                    ...p,
                                    editorial: {
                                      ...p.editorial,
                                      articles: p.editorial.articles.filter((a) => a.id !== art.id),
                                    },
                                  }))
                                }
                                className="text-[#6B768F] hover:text-rose-600 cursor-pointer"
                                aria-label="Cikk törlése"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <input
                            className={inputCls}
                            value={art.kicker}
                            placeholder="Kategória"
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                editorial: {
                                  ...p.editorial,
                                  articles: p.editorial.articles.map((a) =>
                                    a.id === art.id ? { ...a, kicker: e.target.value } : a
                                  ),
                                },
                              }))
                            }
                          />
                          <input
                            className={inputCls}
                            value={art.title}
                            placeholder="Cím"
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                editorial: {
                                  ...p.editorial,
                                  articles: p.editorial.articles.map((a) =>
                                    a.id === art.id ? { ...a, title: e.target.value } : a
                                  ),
                                },
                              }))
                            }
                          />
                          <input
                            className={inputCls}
                            value={art.subtitle}
                            placeholder="Alcím"
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                editorial: {
                                  ...p.editorial,
                                  articles: p.editorial.articles.map((a) =>
                                    a.id === art.id ? { ...a, subtitle: e.target.value } : a
                                  ),
                                },
                              }))
                            }
                          />
                          <textarea
                            rows={4}
                            className={inputCls}
                            value={art.body.join('\n\n')}
                            placeholder="Cikk szövege (üres sorral elválasztva)"
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                editorial: {
                                  ...p.editorial,
                                  articles: p.editorial.articles.map((a) =>
                                    a.id === art.id
                                      ? {
                                          ...a,
                                          body: e.target.value
                                            .split(/\n{2,}/)
                                            .map((s) => s.trim())
                                            .filter(Boolean),
                                        }
                                      : a
                                  ),
                                },
                              }))
                            }
                          />
                          <ImageField
                            label="Kártya fotó"
                            value={art.image}
                            defaultValue={defLoc.editorial.articles[idx]?.image}
                            onChange={(img) =>
                              onUpdate((p) => ({
                                ...p,
                                hu: {
                                  ...p.hu,
                                  editorial: {
                                    ...p.hu.editorial,
                                    articles: p.hu.editorial.articles.map((a, i) =>
                                      i === idx ? { ...a, image: img } : a
                                    ),
                                  },
                                },
                                en: {
                                  ...p.en,
                                  editorial: {
                                    ...p.en.editorial,
                                    articles: p.en.editorial.articles.map((a, i) =>
                                      i === idx ? { ...a, image: img } : a
                                    ),
                                  },
                                },
                              }))
                            }
                          />
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          updateLoc((p) => ({
                            ...p,
                            editorial: {
                              ...p.editorial,
                              articles: [
                                ...p.editorial.articles,
                                {
                                  id: `art-${Date.now()}`,
                                  category: 'magamra',
                                  kicker: 'MAGAMRA',
                                  title: 'Új inspiráló cikk',
                                  subtitle: 'Rövid kedvcsináló alcím.',
                                  image: '/assets/ooops/strip-2.jpg',
                                  imageAlt: 'Cikk illusztráció',
                                  readTime: '3 perc olvasás',
                                  body: ['Írd ide a cikk szövegét...'],
                                },
                              ],
                            },
                          }))
                        }
                        className="w-full py-2 rounded-lg border border-dashed border-[#233357]/25 text-xs font-display font-bold text-[#233357] hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Új cikk hozzáadása
                      </button>
                    </div>
                  )}

                  {sec.id === 'strip' && (
                    <div className="space-y-3">
                      {loc.strip.map((item, idx) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-xl bg-[#FAFBFD] border border-[#233357]/10 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-[11px] font-bold text-[var(--brand-accent)]">
                              {idx + 1}. fotó
                            </span>
                            {loc.strip.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdate((p) => ({
                                    ...p,
                                    hu: {
                                      ...p.hu,
                                      strip: p.hu.strip.filter((_, i) => i !== idx),
                                    },
                                    en: {
                                      ...p.en,
                                      strip: p.en.strip.filter((_, i) => i !== idx),
                                    },
                                  }))
                                }
                                aria-label="Fotó törlése"
                                className="text-[#6B768F] hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <ImageField
                            label={`${idx + 1}. fotó`}
                            value={item.image}
                            defaultValue={defLoc.strip[idx]?.image}
                            onChange={(img) =>
                              onUpdate((p) => ({
                                ...p,
                                hu: {
                                  ...p.hu,
                                  strip: p.hu.strip.map((x, i) =>
                                    i === idx ? { ...x, image: img } : x
                                  ),
                                },
                                en: {
                                  ...p.en,
                                  strip: p.en.strip.map((x, i) =>
                                    i === idx ? { ...x, image: img } : x
                                  ),
                                },
                              }))
                            }
                          />
                          <input
                            className={inputCls}
                            value={item.caption}
                            placeholder="Képaláírás"
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                strip: p.strip.map((x, i) =>
                                  i === idx ? { ...x, caption: e.target.value } : x
                                ),
                              }))
                            }
                          />
                          <label className="flex items-center gap-2 text-[11px] font-semibold text-[#4B5873] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(item.showInstagramBadge)}
                              onChange={(e) =>
                                updateLoc((p) => ({
                                  ...p,
                                  strip: p.strip.map((x, i) =>
                                    i === idx ? { ...x, showInstagramBadge: e.target.checked } : x
                                  ),
                                }))
                              }
                            />
                            Instagram ikon megjelenítése
                          </label>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.id === 'pages' && (
                    <div className="space-y-4">
                      <label className="block">
                        <span className={labelCls}>Rólunk — cím</span>
                        <input
                          className={inputCls}
                          value={loc.about.title}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              about: { ...p.about, title: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <label className="block">
                        <span className={labelCls}>Rólunk — bevezető</span>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={loc.about.lead}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              about: { ...p.about, lead: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <label className="block">
                        <span className={labelCls}>Rólunk — szöveg</span>
                        <textarea
                          rows={4}
                          className={inputCls}
                          value={loc.about.paragraphs.join('\n\n')}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              about: {
                                ...p.about,
                                paragraphs: e.target.value
                                  .split(/\n{2,}/)
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              },
                            }))
                          }
                        />
                      </label>
                      <div className="pt-3 border-t border-[#233357]/10 space-y-3">
                        <label className="block">
                          <span className={labelCls}>Kapcsolat e-mail</span>
                          <input
                            className={inputCls}
                            value={loc.contact.email}
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                contact: { ...p.contact, email: e.target.value },
                              }))
                            }
                          />
                        </label>
                        <label className="block">
                          <span className={labelCls}>Telefonszám</span>
                          <input
                            className={inputCls}
                            value={loc.contact.phone}
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                contact: { ...p.contact, phone: e.target.value },
                              }))
                            }
                          />
                        </label>
                        <label className="block">
                          <span className={labelCls}>Cím</span>
                          <input
                            className={inputCls}
                            value={loc.contact.address}
                            onChange={(e) =>
                              updateLoc((p) => ({
                                ...p,
                                contact: { ...p.contact, address: e.target.value },
                              }))
                            }
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  {sec.id === 'footer' && (
                    <>
                      <label className="block">
                        <span className={labelCls}>Márkanév</span>
                        <input
                          className={inputCls}
                          value={loc.footer.brand}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              footer: { ...p.footer, brand: e.target.value },
                            }))
                          }
                        />
                      </label>
                      <label className="block">
                        <span className={labelCls}>Szerzői jog szöveg</span>
                        <input
                          className={inputCls}
                          value={loc.footer.copyright}
                          onChange={(e) =>
                            updateLoc((p) => ({
                              ...p,
                              footer: { ...p.footer, copyright: e.target.value },
                            }))
                          }
                        />
                      </label>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom export / import / reset / done */}
      <div className="p-4 bg-[#F6F8FC] border-t border-[#233357]/12 space-y-2.5">
        {importError && <p className="text-[11px] font-semibold text-rose-600">{importError}</p>}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white border border-[#233357]/16 text-[11px] font-display font-bold text-[#233357] hover:bg-[#EDF1F7] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            JSON mentés
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white border border-[#233357]/16 text-[11px] font-display font-bold text-[#233357] hover:bg-[#EDF1F7] cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            JSON betöltés
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          {confirmReset ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-[11px] font-display font-bold cursor-pointer"
              >
                Visszaállítás
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#53607B] hover:text-[#233357] cursor-pointer"
              >
                Mégse
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C6882] hover:text-rose-600 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Alaphelyzet
            </button>
          )}

          <button
            type="button"
            onClick={onExitEditMode}
            className="px-5 py-2 rounded-full bg-[var(--brand-accent)] text-white font-display text-xs font-bold hover:opacity-90 cursor-pointer"
          >
            Kész
          </button>
        </div>
      </div>
    </aside>
  );
}
