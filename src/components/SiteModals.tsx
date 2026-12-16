import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  Pause,
  Pencil,
  Phone,
  Play,
  X,
} from 'lucide-react';
import { Lang, LocalizedContent, ModalState } from '../types/site';
import { SafeImage } from './SafeImage';
import { getEmbedVideoUrl, isSafeHref } from '../utils/media';

interface SiteModalsProps {
  modal: ModalState;
  content: LocalizedContent;
  lang: Lang;
  onClose: () => void;
  onChangeModal: (next: ModalState) => void;
  onOpenEditorVideo: () => void;
}

export function SiteModals({
  modal,
  content,
  lang,
  onClose,
  onChangeModal,
  onOpenEditorVideo,
}: SiteModalsProps) {
  useEffect(() => {
    if (modal.type === 'none') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [modal.type, onClose]);

  if (modal.type === 'none') return null;

  const isWide = modal.type === 'video' || modal.type === 'social';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#10162B]/78 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full bg-white text-[var(--brand-navy)] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col ${
          isWide ? 'max-w-4xl' : 'max-w-2xl'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'hu' ? 'Bezárás' : 'Close'}
          className="absolute top-3.5 right-3.5 z-30 w-10 h-10 rounded-full bg-white/92 text-[var(--brand-navy)] shadow-md hover:bg-[var(--brand-accent)] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {modal.type === 'about' && <AboutModalBody content={content} />}
        {modal.type === 'promotions' && (
          <PromotionsModalBody
            content={content}
            onContact={() => onChangeModal({ type: 'contact' })}
          />
        )}
        {modal.type === 'contact' && <ContactModalBody content={content} lang={lang} />}
        {modal.type === 'legal' && <LegalModalBody content={content} legalKey={modal.key} />}
        {modal.type === 'article' && (
          <ArticleModalBody
            content={content}
            articleId={modal.id}
            lang={lang}
            onSelectArticle={(id) => onChangeModal({ type: 'article', id })}
          />
        )}
        {modal.type === 'video' && (
          <VideoModalBody
            content={content}
            lang={lang}
            onEditVideo={() => {
              onClose();
              onOpenEditorVideo();
            }}
          />
        )}
        {modal.type === 'social' && (
          <SocialLightboxBody
            content={content}
            index={modal.index}
            source={modal.source}
            lang={lang}
            onNavigate={(nextIdx) =>
              onChangeModal({ type: 'social', index: nextIdx, source: modal.source })
            }
          />
        )}
      </div>
    </div>
  );
}

function AboutModalBody({ content }: { content: LocalizedContent }) {
  const { about } = content;
  return (
    <div className="overflow-y-auto">
      <div className="aspect-[16/7.5] w-full overflow-hidden bg-[#EFEAE4]">
        <SafeImage src={about.image} alt={about.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-6 sm:p-9">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)] pr-8">
          {about.title}
        </h2>
        <p className="mt-3 text-base sm:text-lg font-medium text-[var(--brand-accent)]">
          {about.lead}
        </p>
        <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-[#46536E]">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-[#233357]/10 grid grid-cols-3 gap-4">
          {about.highlights.map((h, i) => (
            <div key={i}>
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[var(--brand-navy)] tabular-nums">
                {h.value}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#5C6882]">{h.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PromotionsModalBody({
  content,
  onContact,
}: {
  content: LocalizedContent;
  onContact: () => void;
}) {
  const { promotions } = content;
  return (
    <div className="overflow-y-auto p-6 sm:p-9">
      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)] pr-10">
        {promotions.title}
      </h2>
      <p className="mt-2 text-[15px] text-[#53607B]">{promotions.lead}</p>
      <div className="mt-7 space-y-6">
        {promotions.items.map((item) => (
          <article
            key={item.id}
            className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-5 rounded-xl border border-[#233357]/10 overflow-hidden bg-[#FAFBFD]"
          >
            <div className="aspect-[4/3] sm:aspect-auto w-full h-full overflow-hidden bg-[#EFEAE4]">
              <SafeImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-5 flex flex-col justify-between">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.08em] text-[var(--brand-accent)]">
                  {item.period}
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold text-[var(--brand-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5973]">{item.summary}</p>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={onContact}
                  className="inline-flex items-center px-5 py-2 rounded-full bg-[var(--brand-navy)] text-white font-display text-xs font-bold hover:bg-[var(--brand-accent)] transition-colors cursor-pointer"
                >
                  {item.ctaLabel}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ContactModalBody({ content, lang }: { content: LocalizedContent; lang: Lang }) {
  const { contact } = content;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(lang === 'hu' ? 'Kérjük, töltsd ki az összes mezőt.' : 'Please fill out all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        lang === 'hu'
          ? 'Kérjük, érvényes e-mail-címet adj meg.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="overflow-y-auto p-6 sm:p-9">
      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)] pr-10">
        {contact.title}
      </h2>
      <p className="mt-2 text-[15px] text-[#53607B]">{contact.lead}</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-[#46536E] pb-6 border-b border-[#233357]/10">
        <div className="flex items-start gap-2">
          <Mail className="w-4 h-4 mt-0.5 text-[var(--brand-accent)] shrink-0" />
          <span className="break-all">{contact.email}</span>
        </div>
        <div className="flex items-start gap-2">
          <Phone className="w-4 h-4 mt-0.5 text-[var(--brand-accent)] shrink-0" />
          <span>{contact.phone}</span>
        </div>
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 mt-0.5 text-[var(--brand-accent)] shrink-0" />
          <span>{contact.address}</span>
        </div>
      </div>

      {sent ? (
        <div className="mt-8 py-8 text-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h3 className="mt-3 font-display text-xl font-extrabold text-[var(--brand-navy)]">
            {lang === 'hu' ? 'Köszönjük az üzeneted!' : 'Thank you for your message!'}
          </h3>
          <p className="mt-1.5 text-sm text-[#53607B]">
            {lang === 'hu'
              ? 'Munkatársaink hamarosan felveszik veled a kapcsolatot.'
              : 'Our team will get back to you shortly.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="mt-5 px-6 py-2.5 rounded-full bg-[var(--brand-navy)] text-white font-display text-xs font-bold hover:bg-[var(--brand-accent)] transition-colors cursor-pointer"
          >
            {lang === 'hu' ? 'Új üzenet írása' : 'Send another message'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-display font-bold text-[var(--brand-navy)] mb-1.5">
                {lang === 'hu' ? 'Név' : 'Name'}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'hu' ? 'Teljes neved' : 'Your full name'}
                className="w-full rounded-xl border border-[#233357]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--brand-accent)]"
              />
            </label>
            <label className="block">
              <span className="block text-xs font-display font-bold text-[var(--brand-navy)] mb-1.5">
                {lang === 'hu' ? 'E-mail-cím' : 'Email'}
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nev@pelda.hu"
                className="w-full rounded-xl border border-[#233357]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--brand-accent)]"
              />
            </label>
          </div>
          <label className="block">
            <span className="block text-xs font-display font-bold text-[var(--brand-navy)] mb-1.5">
              {lang === 'hu' ? 'Üzenet' : 'Message'}
            </span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={lang === 'hu' ? 'Miben segíthetünk?' : 'How can we help?'}
              className="w-full rounded-xl border border-[#233357]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[var(--brand-accent)] resize-y"
            />
          </label>
          {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}
          <div className="flex items-center justify-between gap-4 pt-1">
            <p className="text-xs text-[#6B768F]">{contact.hours}</p>
            <button
              type="submit"
              className="px-7 py-2.5 rounded-full bg-[var(--brand-accent)] text-white font-display text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
            >
              {lang === 'hu' ? 'Üzenet küldése' : 'Send message'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function LegalModalBody({
  content,
  legalKey,
}: {
  content: LocalizedContent;
  legalKey: 'privacy' | 'legal' | 'terms';
}) {
  const doc = content.legal[legalKey];
  return (
    <div className="overflow-y-auto p-6 sm:p-9">
      <h2 className="font-display text-2xl font-extrabold text-[var(--brand-navy)] pr-10">
        {doc.title}
      </h2>
      <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#46536E]">
        {doc.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function ArticleModalBody({
  content,
  articleId,
  lang,
  onSelectArticle,
}: {
  content: LocalizedContent;
  articleId: string;
  lang: Lang;
  onSelectArticle: (id: string) => void;
}) {
  const article =
    content.editorial.articles.find((a) => a.id === articleId) ?? content.editorial.articles[0];
  if (!article) return null;

  const others = content.editorial.articles.filter((a) => a.id !== article.id);

  return (
    <div className="overflow-y-auto">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFEAE4]">
        <SafeImage
          src={article.image}
          alt={article.imageAlt}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="p-6 sm:p-9">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="font-display font-extrabold uppercase tracking-[0.08em] text-[var(--brand-accent)]">
            {article.kicker}
          </span>
          <span aria-hidden="true" className="text-[#8E98AE]">
            ·
          </span>
          <span className="text-[#66728C]">{article.readTime}</span>
        </div>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[var(--brand-navy)] leading-tight">
          {article.title}
        </h2>
        <p className="mt-2 text-base font-medium text-[#525F7A]">{article.subtitle}</p>
        <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#3F4C66]">
          {article.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-9 pt-6 border-t border-[#233357]/10">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-[#6B768F] mb-3">
              {lang === 'hu' ? 'További cikkek' : 'More stories'}
            </p>
            <div className="flex flex-wrap gap-3">
              {others.map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onSelectArticle(other.id)}
                  className="text-left px-4 py-2.5 rounded-xl bg-[#F4F6FA] hover:bg-[#EAEFF7] transition-colors cursor-pointer"
                >
                  <span className="block font-display text-[11px] font-extrabold text-[var(--brand-accent)]">
                    {other.kicker}
                  </span>
                  <span className="block font-display text-sm font-bold text-[var(--brand-navy)]">
                    {other.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function VideoModalBody({
  content,
  lang,
  onEditVideo,
}: {
  content: LocalizedContent;
  lang: Lang;
  onEditVideo: () => void;
}) {
  const { video } = content;
  const embed = getEmbedVideoUrl(video.videoUrl);
  const [slideIdx, setSlideIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (embed.kind !== 'none' || !playing || video.slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % video.slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [embed.kind, playing, video.slides.length]);

  const currentSlide = video.slides[slideIdx] ?? { image: video.poster, caption: video.title };

  return (
    <div className="bg-[#11172B] text-white">
      <div className="relative aspect-video w-full bg-black overflow-hidden">
        {embed.kind === 'iframe' && (
          <iframe
            src={embed.src}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        )}
        {embed.kind === 'video' && (
          <video src={embed.src} controls autoPlay playsInline className="w-full h-full object-contain" />
        )}
        {embed.kind === 'none' && (
          <>
            <SafeImage
              key={currentSlide.image + slideIdx}
              src={currentSlide.image}
              alt={video.title}
              className={`w-full h-full object-cover ${playing ? 'animate-ooops-kenburns' : ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col gap-4">
              <p className="font-display text-lg sm:text-2xl font-bold text-white max-w-2xl leading-snug">
                {currentSlide.caption}
              </p>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? 'Szünet' : 'Lejátszás'}
                    className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                  <div className="flex items-center gap-1.5 ml-1">
                    {video.slides.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSlideIdx(i)}
                        aria-label={`${i + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          i === slideIdx ? 'w-8 bg-[var(--brand-accent)]' : 'w-3 bg-white/45 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onEditVideo}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-display font-semibold cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  {lang === 'hu' ? 'Saját YouTube/MP4 link' : 'Set YouTube/MP4 URL'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="px-6 py-4 flex items-center justify-between gap-4 bg-[#151B33]">
        <div>
          <h3 className="font-display text-base font-bold text-white">{video.title}</h3>
          <p className="text-xs text-white/70">{video.subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function SocialLightboxBody({
  content,
  index,
  source,
  lang,
  onNavigate,
}: {
  content: LocalizedContent;
  index: number;
  source: 'grid' | 'strip';
  lang: Lang;
  onNavigate: (nextIdx: number) => void;
}) {
  const list = source === 'grid' ? content.social.posts : content.strip;
  const safeIdx = ((index % list.length) + list.length) % list.length;
  const item = list[safeIdx];
  if (!item) return null;

  const isPost = 'date' in item;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.25fr_0.95fr] bg-white overflow-y-auto">
      <div className="relative aspect-square md:aspect-auto md:min-h-[420px] bg-[#151B33] flex items-center justify-center overflow-hidden">
        <SafeImage src={item.image} alt={item.alt} className="w-full h-full object-cover" />
        <button
          type="button"
          onClick={() => onNavigate(safeIdx - 1)}
          aria-label={lang === 'hu' ? 'Előző kép' : 'Previous photo'}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 text-white hover:bg-[var(--brand-accent)] transition-colors flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate(safeIdx + 1)}
          aria-label={lang === 'hu' ? 'Következő kép' : 'Next photo'}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 text-white hover:bg-[var(--brand-accent)] transition-colors flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="font-display font-extrabold uppercase tracking-[0.06em] text-[var(--brand-accent)]">
              {isPost ? item.platform : 'Instagram'}
            </span>
            {isPost && item.date && (
              <>
                <span aria-hidden="true" className="text-[#8E98AE]">
                  ·
                </span>
                <span className="text-[#66728C]">{item.date}</span>
              </>
            )}
          </div>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#2F3B54]">
            {item.caption}
          </p>
        </div>

        <div className="mt-8 pt-4 border-t border-[#233357]/10 flex items-center justify-between gap-3">
          <span className="text-xs text-[#6B768F] tabular-nums">
            {safeIdx + 1} / {list.length}
          </span>
          <a
            href={isSafeHref(item.url)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--brand-navy)] text-white font-display text-xs font-bold hover:bg-[var(--brand-accent)] transition-colors"
          >
            {lang === 'hu' ? 'Megnyitás' : 'Open post'}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
