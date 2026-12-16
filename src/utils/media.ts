export function fileToCompressedDataUrl(file: File, maxDim = 1400, quality = 0.84): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Nem sikerült beolvasni a fájlt.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Érvénytelen képfájl.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputType, quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function getEmbedVideoUrl(rawUrl: string): { kind: 'iframe' | 'video' | 'none'; src: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { kind: 'none', src: '' };

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = url.searchParams.get('v') || url.pathname.split('/embed/')[1] || url.pathname.split('/shorts/')[1];
      if (id) {
        const cleanId = id.split(/[?&#/]/)[0];
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${cleanId}?autoplay=1&rel=0` };
      }
    }
    if (host === 'youtu.be') {
      const cleanId = url.pathname.replace('/', '').split(/[?&#/]/)[0];
      if (cleanId) {
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${cleanId}?autoplay=1&rel=0` };
      }
    }
    if (host === 'vimeo.com') {
      const cleanId = url.pathname.replace('/', '').split(/[?&#/]/)[0];
      if (/^\d+$/.test(cleanId)) {
        return { kind: 'iframe', src: `https://player.vimeo.com/video/${cleanId}?autoplay=1` };
      }
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url.pathname)) {
      return { kind: 'video', src: trimmed };
    }
  } catch {
    return { kind: 'none', src: '' };
  }
  return { kind: 'none', src: '' };
}

export function isSafeHref(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:') {
      return parsed.toString();
    }
  } catch {
    return '#';
  }
  return '#';
}
