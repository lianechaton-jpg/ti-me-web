import { useCallback, useEffect, useRef, useState } from 'react';
import { Pencil, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  EditorSectionId,
  Lang,
  ModalState,
  PageBlockId,
  SiteContent,
  SocialPlatform,
} from './types/site';
import { DEFAULT_SITE_CONTENT } from './data/defaultContent';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductBandSection } from './components/ProductBandSection';
import { VideoBannerSection } from './components/VideoBannerSection';
import { SocialSection } from './components/SocialSection';
import { EditorialSection } from './components/EditorialSection';
import { StripAndFooter } from './components/StripAndFooter';
import { SiteModals } from './components/SiteModals';
import { EditorDrawer } from './components/EditorDrawer';

const STORAGE_KEY = 'ooops_site_content_v1';

const ALL_BLOCKS: PageBlockId[] = [
  'hero',
  'products',
  'video',
  'social',
  'editorial',
  'strip',
  'footer',
];

const BLOCK_LABELS: Record<Lang, Record<PageBlockId, string>> = {
  hu: {
    hero: 'Hero fejléc',
    products: 'Termékcsaládok',
    video: 'Videó banner',
    social: 'Közösségi rács',
    editorial: 'Figyelem cikkek',
    strip: 'Alsó képsáv',
    footer: 'Lábléc',
  },
  en: {
    hero: 'Hero banner',
    products: 'Product lines',
    video: 'Video banner',
    social: 'Social grid',
    editorial: 'Editorial articles',
    strip: 'Photo strip',
    footer: 'Footer',
  },
};

function loadInitialContent(): SiteContent {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    if (!parsed.hu || !parsed.en || !parsed.theme) return DEFAULT_SITE_CONTENT;
    return {
      hiddenBlocks: Array.isArray(parsed.hiddenBlocks) ? parsed.hiddenBlocks : [],
      theme: { ...DEFAULT_SITE_CONTENT.theme, ...parsed.theme },
      socialLinks: { ...DEFAULT_SITE_CONTENT.socialLinks, ...parsed.socialLinks },
      hu: { ...DEFAULT_SITE_CONTENT.hu, ...parsed.hu },
      en: { ...DEFAULT_SITE_CONTENT.en, ...parsed.en },
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [content, setContent] = useState<SiteContent>(loadInitialContent);
  const [lang, setLang] = useState<Lang>('hu');
  const [activePlatform, setActivePlatform] = useState<SocialPlatform>('facebook');
  const [careFocus, setCareFocus] = useState<'magamra' | 'masokra' | null>(null);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [editMode, setEditMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editorSection, setEditorSection] = useState<EditorSectionId>('hero');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'quota'>('idle');
  const [lastDeletedBlock, setLastDeletedBlock] = useState<PageBlockId | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  // Sync brand theme colors to CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-accent', content.theme.accent);
    root.style.setProperty('--brand-navy', content.theme.navy);
    root.style.setProperty('--brand-dark', content.theme.dark);
  }, [content.theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    };
  }, []);

  const handleUpdateContent = useCallback((updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setSaveStatus('saved');
      } catch {
        setSaveStatus('quota');
      }
      return next;
    });
  }, []);

  const handleDeleteBlock = useCallback(
    (blockId: PageBlockId) => {
      handleUpdateContent((prev) =>
        prev.hiddenBlocks.includes(blockId)
          ? prev
          : { ...prev, hiddenBlocks: [...prev.hiddenBlocks, blockId] }
      );
      setLastDeletedBlock(blockId);
      if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = window.setTimeout(() => setLastDeletedBlock(null), 6500);
    },
    [handleUpdateContent]
  );

  const handleRestoreBlock = useCallback(
    (blockId: PageBlockId) => {
      handleUpdateContent((prev) => ({
        ...prev,
        hiddenBlocks: prev.hiddenBlocks.filter((id) => id !== blockId),
      }));
      setLastDeletedBlock((cur) => (cur === blockId ? null : cur));
    },
    [handleUpdateContent]
  );

  const handleRestoreAllBlocks = useCallback(() => {
    handleUpdateContent((prev) => ({ ...prev, hiddenBlocks: [] }));
    setLastDeletedBlock(null);
  }, [handleUpdateContent]);

  const handleReset = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setContent(DEFAULT_SITE_CONTENT);
    setSaveStatus('idle');
    setLastDeletedBlock(null);
  }, []);

  const openEditorAt = useCallback((section: EditorSectionId) => {
    setEditorSection(section);
    setEditMode(true);
    setDrawerOpen(true);
  }, []);

  const isVisible = (id: PageBlockId) => !content.hiddenBlocks.includes(id);
  const heroVisible = isVisible('hero');
  const allBlocksHidden = ALL_BLOCKS.every((id) => content.hiddenBlocks.includes(id));
  const showProductArch = isVisible('video') || isVisible('social');
  const localized = content[lang];

  return (
    <div className="min-h-screen bg-white text-[var(--brand-navy)] overflow-x-clip flex flex-col">
      <Header
        content={localized}
        socialLinks={content.socialLinks}
        lang={lang}
        editMode={editMode}
        solid={!heroVisible}
        onToggleLang={setLang}
        onOpenAbout={() => setModal({ type: 'about' })}
        onGoProducts={() => {
          if (!isVisible('products')) return;
          scrollToId('termekek');
        }}
        onGoCare={(focus) => {
          if (!isVisible('editorial')) return;
          setCareFocus(focus);
          scrollToId('figyelem');
        }}
        onOpenPromotions={() => setModal({ type: 'promotions' })}
        onOpenContact={() => setModal({ type: 'contact' })}
        onSelectSocial={(platform) => {
          if (!isVisible('social')) return;
          setActivePlatform(platform);
          scrollToId('kozosseg');
        }}
        onFocusEditor={() => openEditorAt('header')}
      />

      <main className={`flex-1 ${heroVisible ? '' : 'pt-16 lg:pt-[78px]'}`}>
        {heroVisible && (
          <HeroSection
            hero={localized.hero}
            lang={lang}
            editMode={editMode}
            onCtaClick={() => {
              setCareFocus('magamra');
              scrollToId('figyelem');
            }}
            onFocusEditor={() => openEditorAt('hero')}
            onDeleteBlock={() => handleDeleteBlock('hero')}
          />
        )}

        {isVisible('products') && (
          <ProductBandSection
            lines={localized.productLines}
            lang={lang}
            editMode={editMode}
            showBottomArch={showProductArch}
            onFocusEditor={() => openEditorAt('products')}
            onDeleteBlock={() => handleDeleteBlock('products')}
          />
        )}

        {isVisible('video') && (
          <VideoBannerSection
            video={localized.video}
            lang={lang}
            editMode={editMode}
            onPlay={() => setModal({ type: 'video' })}
            onFocusEditor={() => openEditorAt('video')}
            onDeleteBlock={() => handleDeleteBlock('video')}
          />
        )}

        {isVisible('social') && (
          <SocialSection
            social={localized.social}
            activePlatform={activePlatform}
            lang={lang}
            editMode={editMode}
            onChangePlatform={setActivePlatform}
            onOpenPost={(index) => setModal({ type: 'social', index, source: 'grid' })}
            onFocusEditor={() => openEditorAt('social')}
            onDeleteBlock={() => handleDeleteBlock('social')}
          />
        )}

        {isVisible('editorial') && (
          <EditorialSection
            editorial={localized.editorial}
            activeFocus={careFocus}
            lang={lang}
            editMode={editMode}
            onChangeFocus={setCareFocus}
            onOpenArticle={(id) => setModal({ type: 'article', id })}
            onFocusEditor={() => openEditorAt('editorial')}
            onDeleteBlock={() => handleDeleteBlock('editorial')}
          />
        )}

        {allBlocksHidden && (
          <section className="max-w-lg mx-auto px-6 py-28 text-center">
            <h1 className="font-display text-2xl font-extrabold text-[var(--brand-navy)]">
              {lang === 'hu' ? 'Minden blokk törölve lett' : 'All blocks have been deleted'}
            </h1>
            <p className="mt-2.5 text-sm text-[#53607B]">
              {lang === 'hu'
                ? 'A szerkesztőpanelben egyenként vagy egy kattintással visszaállíthatod őket.'
                : 'Restore them individually or all at once from the editor panel.'}
            </p>
            <button
              type="button"
              onClick={handleRestoreAllBlocks}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--brand-accent)] text-white font-display text-xs font-bold hover:opacity-90 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {lang === 'hu' ? 'Összes blokk visszaállítása' : 'Restore all blocks'}
            </button>
          </section>
        )}
      </main>

      <StripAndFooter
        content={localized}
        socialLinks={content.socialLinks}
        lang={lang}
        editMode={editMode}
        showStrip={isVisible('strip')}
        showFooter={isVisible('footer')}
        onOpenStripItem={(index) => setModal({ type: 'social', index, source: 'strip' })}
        onOpenAbout={() => setModal({ type: 'about' })}
        onGoProducts={() => {
          if (!isVisible('products')) return;
          scrollToId('termekek');
        }}
        onGoCare={() => {
          if (!isVisible('editorial')) return;
          setCareFocus(null);
          scrollToId('figyelem');
        }}
        onOpenPromotions={() => setModal({ type: 'promotions' })}
        onOpenContact={() => setModal({ type: 'contact' })}
        onOpenLegal={(key) => setModal({ type: 'legal', key })}
        onFocusEditor={(sec) => openEditorAt(sec)}
        onDeleteStrip={() => handleDeleteBlock('strip')}
        onDeleteFooter={() => handleDeleteBlock('footer')}
      />

      <SiteModals
        modal={modal}
        content={localized}
        lang={lang}
        onClose={() => setModal({ type: 'none' })}
        onChangeModal={setModal}
        onOpenEditorVideo={() => openEditorAt('video')}
      />

      <EditorDrawer
        open={drawerOpen}
        activeSection={editorSection}
        lang={lang}
        content={content}
        saveStatus={saveStatus}
        onCloseDrawer={() => setDrawerOpen(false)}
        onExitEditMode={() => {
          setDrawerOpen(false);
          setEditMode(false);
        }}
        onChangeSection={setEditorSection}
        onChangeLang={setLang}
        onUpdate={handleUpdateContent}
        onDeleteBlock={handleDeleteBlock}
        onRestoreBlock={handleRestoreBlock}
        onRestoreAllBlocks={handleRestoreAllBlocks}
        onReset={handleReset}
      />

      {/* Undo toast after deleting a block */}
      {lastDeletedBlock && (
        <div
          role="status"
          className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#151B33] text-white text-xs font-semibold shadow-[0_10px_28px_rgba(16,22,43,0.34)] border border-white/15"
        >
          <span>
            {BLOCK_LABELS[lang][lastDeletedBlock]}{' '}
            {lang === 'hu' ? 'törölve' : 'deleted'}
          </span>
          <button
            type="button"
            onClick={() => handleRestoreBlock(lastDeletedBlock)}
            className="font-display font-bold text-[var(--brand-accent)] hover:underline cursor-pointer"
          >
            {lang === 'hu' ? 'Visszavonás' : 'Undo'}
          </button>
          <button
            type="button"
            onClick={() => setLastDeletedBlock(null)}
            aria-label={lang === 'hu' ? 'Bezárás' : 'Dismiss'}
            className="text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Discreet floating edit trigger in the bottom-right corner */}
      {!drawerOpen && (
        <button
          type="button"
          onClick={() => {
            setEditMode(true);
            setDrawerOpen(true);
          }}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--brand-dark)] text-white font-display text-xs font-bold shadow-[0_10px_28px_rgba(16,22,43,0.34)] border border-white/20 hover:bg-[var(--brand-accent)] hover:border-[var(--brand-accent)] transition-colors cursor-pointer"
        >
          {editMode ? (
            <>
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {lang === 'hu' ? 'Szerkesztőpanel' : 'Editor panel'}
            </>
          ) : (
            <>
              <Pencil className="w-3.5 h-3.5" />
              {lang === 'hu' ? 'Szerkesztés' : 'Edit page'}
            </>
          )}
        </button>
      )}
    </div>
  );
}
