import { Check, Link2, Share2 } from 'lucide-react';
import { useState } from 'react';
import type { GalleryItem } from '@/pages/gallery';
import type { NewsItem } from '@/types/news';
import {
    buildGalleryWhatsAppMessage,
    buildNewsWhatsAppMessage,
    WhatsAppIcon,
} from '@/components/whatsapp-share-button';

interface SocialShareBarProps {
    type: 'news' | 'gallery';
    item: NewsItem | GalleryItem;
    className?: string;
}

function FacebookIcon({ className = 'size-3.5' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
        </svg>
    );
}

function InstagramIcon({ className = 'size-3.5' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
    );
}

function XIcon({ className = 'size-3.5' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}

function getShareUrl(type: 'news' | 'gallery', item: NewsItem | GalleryItem): string {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    if (type === 'news') {
        const news = item as NewsItem;
        const slug = news.slug || news.id;
        return `${origin}/berita/${encodeURIComponent(String(slug))}`;
    }

    const gallery = item as GalleryItem;
    const slug =
        (gallery as GalleryItem & { slug?: string }).slug ||
        (gallery.title
            ? `${gallery.title
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)/g, '')}-${gallery.id}`
            : gallery.id);

    return `${origin}/galeri/${encodeURIComponent(String(slug))}`;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        // Fallback below
    }

    try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        return ok;
    } catch {
        return false;
    }
}

export function SocialShareBar({ type, item, className = '' }: SocialShareBarProps) {
    const [copiedState, setCopiedState] = useState<'idle' | 'link' | 'instagram'>('idle');

    const shareUrl = getShareUrl(type, item);
    const title = item.title || (type === 'news' ? 'Berita Sekolah' : 'Galeri Kegiatan Sekolah');

    const handleShareWhatsApp = () => {
        const message =
            type === 'news'
                ? buildNewsWhatsAppMessage(item as NewsItem)
                : buildGalleryWhatsAppMessage(item as GalleryItem);
        window.open(
            `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`,
            '_blank',
            'noopener,noreferrer',
        );
    };

    const handleShareFacebook = () => {
        window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
            '_blank',
            'noopener,noreferrer',
        );
    };

    const handleShareX = () => {
        const text =
            type === 'news'
                ? `${title} — Berita Sekolah`
                : `Galeri Kegiatan: ${title}`;
        window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,
            '_blank',
            'noopener,noreferrer',
        );
    };

    const handleShareInstagram = async () => {
        const caption = `${title}\n${shareUrl}`;
        await copyTextToClipboard(caption);
        setCopiedState('instagram');
        window.setTimeout(() => setCopiedState('idle'), 2600);
        window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
    };

    const handleCopyLink = async () => {
        const ok = await copyTextToClipboard(shareUrl);
        if (ok) {
            setCopiedState('link');
            window.setTimeout(() => setCopiedState('idle'), 2200);
        }
    };

    return (
        <div
            className={`flex flex-wrap items-center justify-between gap-2.5 border-b border-gray-100 bg-gray-50/80 px-5 py-2.5 dark:border-gray-800 dark:bg-[#130E24]/80 ${className}`}
        >
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 dark:text-gray-400">
                <Share2 className="size-3.5 text-[var(--brand-primary,#FF6B35)]" />
                <span>Bagikan:</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
                {/* WhatsApp */}
                <button
                    type="button"
                    onClick={handleShareWhatsApp}
                    title="Bagikan ke WhatsApp"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs transition-all hover:bg-[#1fb857] active:scale-95"
                >
                    <WhatsAppIcon className="size-3.5" />
                    <span className="hidden sm:inline">WhatsApp</span>
                </button>

                {/* Facebook */}
                <button
                    type="button"
                    onClick={handleShareFacebook}
                    title="Bagikan ke Facebook"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs transition-all hover:bg-[#1465d1] active:scale-95"
                >
                    <FacebookIcon className="size-3.5" />
                    <span className="hidden sm:inline">Facebook</span>
                </button>

                {/* Instagram */}
                <button
                    type="button"
                    onClick={() => void handleShareInstagram()}
                    title="Salin link & buka Instagram"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs transition-all hover:opacity-90 active:scale-95"
                >
                    {copiedState === 'instagram' ? (
                        <Check className="size-3.5" />
                    ) : (
                        <InstagramIcon className="size-3.5" />
                    )}
                    <span className="hidden sm:inline">
                        {copiedState === 'instagram' ? 'Disalin utk IG' : 'Instagram'}
                    </span>
                </button>

                {/* X (Twitter) */}
                <button
                    type="button"
                    onClick={handleShareX}
                    title="Bagikan ke X"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs transition-all hover:bg-black active:scale-95 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                >
                    <XIcon className="size-3" />
                    <span className="hidden sm:inline">X</span>
                </button>

                {/* Copy Link */}
                <button
                    type="button"
                    onClick={() => void handleCopyLink()}
                    title="Salin tautan"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold shadow-xs transition-all active:scale-95 ${
                        copiedState === 'link'
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-[var(--brand-primary,#FF6B35)] hover:text-[var(--brand-primary,#FF6B35)] dark:border-gray-700 dark:bg-[#1E1735] dark:text-gray-200'
                    }`}
                >
                    {copiedState === 'link' ? (
                        <>
                            <Check className="size-3.5" />
                            <span>Tersalin!</span>
                        </>
                    ) : (
                        <>
                            <Link2 className="size-3.5" />
                            <span>Salin Link</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
