import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    ChevronLeft,
    ChevronRight,
    Download,
    ExternalLink,
    Eye,
    FileText,
    Instagram,
    Newspaper,
    User,
    Youtube,
} from 'lucide-react';
import { useState } from 'react';
import { PublicDetailSidebar } from '@/components/public-detail-sidebar';
import { PublicFooter } from '@/components/public-footer';
import { PublicHeader } from '@/components/public-header';
import { PwaInstallPrompt } from '@/components/pwa-install-prompt';
import { ShimmerImage } from '@/components/shimmer-image';
import { SocialShareBar } from '@/components/social-share-bar';
import type { GalleryItem } from '@/pages/gallery';
import type { NewsItem } from '@/types/news';

interface PublicNewsShowProps {
    news: NewsItem;
    relatedNews: NewsItem[];
    popularNews: NewsItem[];
    latestGalleries: GalleryItem[];
}

function extractYouTubeVideoId(url?: string | null): string | null {
    if (!url) return null;
    const match = url.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    );
    return match ? match[1] : null;
}

function formatFileSize(bytes?: number): string {
    if (!bytes || bytes <= 0) return 'Dokumen PDF';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(2)} MB`;
}

export default function PublicNewsShow({
    news,
    relatedNews = [],
    popularNews = [],
    latestGalleries = [],
}: PublicNewsShowProps) {
    const { school } = usePage<{ school?: { name?: string; logo_url?: string } }>().props;
    const schoolName = school?.name || 'Sekolah Digital';

    const [activeImageIdx, setActiveImageIdx] = useState(0);

    const allImages =
        news.images_urls && news.images_urls.length > 0
            ? news.images_urls
            : news.image_url
              ? [news.image_url]
              : [];

    const currentImage = allImages[activeImageIdx] || allImages[0];

    const allAttachments =
        news.attachments_data && news.attachments_data.length > 0
            ? news.attachments_data
            : news.attachment_url
              ? [
                    {
                        url: news.attachment_url,
                        name: news.attachment_name || 'Lampiran Dokumen.pdf',
                        size: 0,
                        formatted_size: 'Dokumen PDF',
                    },
                ]
              : [];

    const plainExcerpt =
        news.excerpt ||
        (news.content || '')
            .replace(/<[^>]*>?/gm, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 160);

    const youtubeId = extractYouTubeVideoId(news.youtube_url);

    return (
        <>
            <Head title={`${news.title} — ${schoolName}`}>
                <meta property="og:title" content={news.title} />
                <meta property="og:description" content={plainExcerpt} />
                {currentImage && <meta property="og:image" content={currentImage} />}
            </Head>

            <div className="min-h-screen bg-page-gradient flex flex-col">
                <PublicHeader />

                <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
                    {/* Breadcrumb & Back Link */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <Link
                            href="/berita"
                            className="inline-flex items-center gap-2 rounded-xl border border-gray-200/80 bg-white/90 px-3.5 py-2 text-xs font-bold text-gray-700 shadow-xs transition-all hover:border-[var(--brand-primary,#FF6B35)] hover:text-[var(--brand-primary,#FF6B35)] dark:border-white/10 dark:bg-[#18122B]/90 dark:text-gray-200"
                        >
                            <ArrowLeft className="size-3.5" />
                            <span>Kembali ke Daftar Berita</span>
                        </Link>

                        <nav className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                            <Link href="/" className="hover:text-[var(--brand-primary,#FF6B35)]">
                                Beranda
                            </Link>
                            <span>/</span>
                            <Link href="/berita" className="hover:text-[var(--brand-primary,#FF6B35)]">
                                Berita
                            </Link>
                            {news.category && (
                                <>
                                    <span>/</span>
                                    <span className="font-semibold text-[var(--brand-primary,#FF6B35)]">
                                        {news.category.name}
                                    </span>
                                </>
                            )}
                        </nav>
                    </div>

                    {/* 2-Column Layout: 75% (9 cols) Main Detail + 25% (3 cols) Sidebar */}
                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                        <article className="overflow-hidden rounded-[28px] border border-gray-200/80 bg-white shadow-[0_12px_40px_rgb(0,0,0,0.05)] lg:col-span-9 dark:border-white/[0.08] dark:bg-[#18122B]">
                        {/* Article Header Metadata */}
                        <div className="p-6 pb-5 sm:p-8 sm:pb-6">
                            <div className="flex flex-wrap items-center gap-2">
                                {news.category && (
                                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold text-[var(--brand-primary,#FF6B35)] dark:bg-orange-950/70 dark:text-[#FFA07A]">
                                        {news.category.name}
                                    </span>
                                )}
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                                    <Calendar className="size-3.5 text-[var(--brand-primary,#FF6B35)]" />
                                    {news.formatted_date}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                                    <User className="size-3.5 text-gray-400" />
                                    {news.author?.name || 'Redaksi Sekolah'}
                                </span>
                                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-bold text-gray-600 dark:bg-white/[0.07] dark:text-gray-300">
                                    <Eye className="size-3.5 text-[var(--brand-primary,#FF6B35)]" />
                                    <span>{news.views_count ?? 0} kali dilihat</span>
                                </span>
                            </div>

                            <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight text-gray-900 sm:text-3xl md:text-[34px] dark:text-white">
                                {news.title}
                            </h1>
                        </div>

                        {/* Social Share Strip */}
                        <SocialShareBar
                            type="news"
                            item={news}
                            className="border-t border-gray-100 px-6 sm:px-8 dark:border-gray-800"
                        />

                        {/* Article Body */}
                        <div className="space-y-6 p-6 sm:p-8">
                            {/* Photo Carousel */}
                            {allImages.length > 0 && currentImage && (
                                <div className="space-y-3">
                                    <div className="relative min-h-56 overflow-hidden rounded-2xl border border-gray-100 bg-black/5 dark:border-gray-800">
                                        <ShimmerImage
                                            src={currentImage}
                                            alt={news.title}
                                            wrapperClassName="relative min-h-56 w-full overflow-hidden"
                                            className="max-h-[520px] w-full object-cover"
                                            loading="eager"
                                        />
                                        {allImages.length > 1 && (
                                            <>
                                                <span className="absolute right-3 bottom-3 z-20 rounded-lg bg-black/70 px-2.5 py-1 text-[11px] font-black text-white backdrop-blur-xs">
                                                    {activeImageIdx + 1} / {allImages.length} Foto
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setActiveImageIdx((prev) =>
                                                            prev > 0 ? prev - 1 : allImages.length - 1,
                                                        )
                                                    }
                                                    className="absolute top-1/2 left-3 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition-colors hover:bg-black/80"
                                                >
                                                    <ChevronLeft className="size-5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setActiveImageIdx((prev) =>
                                                            prev < allImages.length - 1 ? prev + 1 : 0,
                                                        )
                                                    }
                                                    className="absolute top-1/2 right-3 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition-colors hover:bg-black/80"
                                                >
                                                    <ChevronRight className="size-5" />
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    {allImages.length > 1 && (
                                        <div className="flex items-center gap-2 overflow-x-auto py-1">
                                            {allImages.map((img, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => setActiveImageIdx(idx)}
                                                    className={`relative size-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                                                        activeImageIdx === idx
                                                            ? 'border-[#FF6B35] ring-2 ring-orange-200 dark:ring-orange-900'
                                                            : 'border-transparent opacity-60 hover:opacity-100'
                                                    }`}
                                                >
                                                    <ShimmerImage
                                                        src={img}
                                                        alt={`Foto ${idx + 1}`}
                                                        className="size-full object-cover"
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Rich HTML Content */}
                            <div
                                className="prose prose-sm sm:prose-base max-w-none leading-relaxed text-gray-700 dark:prose-invert dark:text-gray-300"
                                dangerouslySetInnerHTML={{ __html: news.content }}
                            />

                            {/* Embed Instagram */}
                            {news.instagram_url && (
                                <div className="space-y-3.5 rounded-2xl border-2 border-pink-200/80 bg-gradient-to-br from-pink-50/60 via-white to-purple-50/40 p-5 dark:border-pink-900/50 dark:from-pink-950/20 dark:via-gray-900 dark:to-purple-950/20">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white shadow-xs">
                                                <Instagram className="size-4.5" />
                                            </div>
                                            <div>
                                                <h4 className="text-xs font-black tracking-wider text-pink-950 uppercase dark:text-pink-200">
                                                    Postingan Instagram Terkait
                                                </h4>
                                                <span className="text-[11px] text-gray-500 dark:text-gray-400">
                                                    Lihat dokumentasi asli pada akun Instagram resmi sekolah
                                                </span>
                                            </div>
                                        </div>
                                        <a
                                            href={news.instagram_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-orange-500 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-90"
                                        >
                                            <ExternalLink className="size-3.5" />
                                            Buka di Instagram
                                        </a>
                                    </div>

                                    {news.instagram_embed_url && (
                                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800">
                                            <iframe
                                                src={news.instagram_embed_url}
                                                title={news.title}
                                                className="h-[520px] w-full border-0"
                                                allow="encrypted-media"
                                            />
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Embed YouTube */}
                            {news.youtube_url && youtubeId && (
                                <div className="space-y-3.5 rounded-2xl border-2 border-red-200/80 bg-gradient-to-br from-red-50/60 via-white to-orange-50/40 p-5 dark:border-red-900/50 dark:from-red-950/20 dark:via-gray-900 dark:to-orange-950/20">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex size-8 items-center justify-center rounded-xl bg-red-600 text-white shadow-xs">
                                                <Youtube className="size-4.5" />
                                            </div>
                                            <div>
                                                <h4 className="text-xs font-black tracking-wider text-red-950 uppercase dark:text-red-200">
                                                    Video YouTube Terkait
                                                </h4>
                                                <span className="text-[11px] text-gray-500 dark:text-gray-400">
                                                    Tonton video dokumentasi resmi melalui pemutar di bawah ini
                                                </span>
                                            </div>
                                        </div>
                                        <a
                                            href={news.youtube_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-red-700"
                                        >
                                            <ExternalLink className="size-3.5" />
                                            Tonton di YouTube
                                        </a>
                                    </div>

                                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-sm dark:border-gray-800">
                                        <iframe
                                            src={
                                                news.youtube_embed_url ||
                                                `https://www.youtube-nocookie.com/embed/${youtubeId}`
                                            }
                                            title={`Video ${news.title}`}
                                            className="size-full border-0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Lampiran Dokumen PDF */}
                            {allAttachments.length > 0 && (
                                <div className="space-y-3 rounded-2xl border-2 border-red-200 bg-red-50/70 p-5 dark:border-red-900/60 dark:bg-red-950/30">
                                    <div className="flex items-center gap-2">
                                        <FileText className="size-5 text-red-600 dark:text-red-400" />
                                        <h4 className="text-xs font-black tracking-wider text-red-950 uppercase dark:text-red-300">
                                            Lampiran Dokumen Resmi ({allAttachments.length})
                                        </h4>
                                    </div>

                                    <div className="divide-y divide-red-200/60 dark:divide-red-900/40">
                                        {allAttachments.map((att, idx) => (
                                            <div
                                                key={idx}
                                                className="flex flex-col gap-4 pt-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
                                            >
                                                <div className="flex min-w-0 items-center gap-3.5">
                                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-900/60 dark:text-red-300">
                                                        <FileText className="size-5" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <h5 className="truncate text-sm font-extrabold text-gray-900 dark:text-white">
                                                            {att.name}
                                                        </h5>
                                                        <span className="block text-[10px] text-gray-500">
                                                            Ukuran:{' '}
                                                            {att.formatted_size || formatFileSize(att.size)}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex shrink-0 items-center gap-2">
                                                    {att.url && (
                                                        <>
                                                            <a
                                                                href={att.url}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3 py-1.5 text-xs font-bold text-red-700 shadow-xs hover:bg-red-50 dark:border-red-800 dark:bg-gray-800 dark:text-red-300"
                                                            >
                                                                <Eye className="size-3.5" />
                                                                Lihat PDF
                                                            </a>
                                                            <a
                                                                href={att.url}
                                                                download
                                                                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-red-700"
                                                            >
                                                                <Download className="size-3.5" />
                                                                Unduh PDF
                                                            </a>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Berita Lainnya di Bawah Detail Berita */}
                            {(() => {
                                const seen = new Set<number>([news.id]);
                                const bottomNews: NewsItem[] = [];
                                for (const item of [...relatedNews, ...popularNews]) {
                                    if (!seen.has(item.id)) {
                                        seen.add(item.id);
                                        bottomNews.push(item);
                                    }
                                    if (bottomNews.length >= 3) break;
                                }
                                if (bottomNews.length === 0) return null;

                                return (
                                    <div className="mt-8 border-t border-gray-100 pt-6 dark:border-gray-800">
                                        <div className="mb-4 flex items-center justify-between gap-2">
                                            <div>
                                                <h4 className="text-sm font-black text-gray-900 dark:text-white">
                                                    Berita Lainnya
                                                </h4>
                                                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                                                    Baca juga informasi & kegiatan sekolah terbaru lainnya
                                                </p>
                                            </div>
                                            <Link
                                                href="/berita"
                                                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary,#FF6B35)] hover:underline"
                                            >
                                                <span>Semua Berita</span>
                                                <ArrowRight className="size-3.5" />
                                            </Link>
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                            {bottomNews.map((item) => (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    onClick={() =>
                                                        router.visit(
                                                            `/berita/${encodeURIComponent(item.slug || String(item.id))}`,
                                                        )
                                                    }
                                                    className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-primary,#FF6B35)]/50 hover:shadow-md dark:border-white/[0.08] dark:bg-[#130E24]"
                                                >
                                                    <div className="relative h-32 w-full overflow-hidden bg-gradient-to-tr from-orange-100 via-amber-50 to-teal-50 dark:from-gray-900 dark:via-purple-950/30 dark:to-gray-800">
                                                        {item.image_url ? (
                                                            <ShimmerImage
                                                                src={item.image_url}
                                                                alt={item.title}
                                                                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                            />
                                                        ) : (
                                                            <div className="flex size-full items-center justify-center text-[var(--brand-primary,#FF6B35)]/70">
                                                                <Newspaper className="size-6" />
                                                            </div>
                                                        )}
                                                        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                                                        <span className="absolute bottom-2 left-2 z-30 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white/95 backdrop-blur-sm">
                                                            <Calendar className="size-2.5 text-amber-300" />
                                                            {item.formatted_date}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-1 flex-col p-3.5">
                                                        {item.category && (
                                                            <span className="text-[10px] font-bold text-[var(--brand-primary,#FF6B35)]">
                                                                {item.category.name}
                                                            </span>
                                                        )}
                                                        <h5 className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug text-gray-900 transition-colors group-hover:text-[var(--brand-primary,#FF6B35)] dark:text-white">
                                                            {item.title}
                                                        </h5>
                                                        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[11px] font-bold text-[var(--brand-primary,#FF6B35)]">
                                                            <span>Baca Selengkapnya</span>
                                                            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                                                        </span>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })()}
                        </div>
                    </article>

                        <div className="lg:col-span-3">
                            <PublicDetailSidebar
                                categoryName={news.category?.name}
                                relatedNews={relatedNews}
                                popularNews={popularNews}
                                latestGalleries={latestGalleries}
                            />
                        </div>
                    </div>
                </main>

                <PublicFooter />
                <PwaInstallPrompt />
            </div>
        </>
    );
}

PublicNewsShow.layout = (page: React.ReactNode) => page;
