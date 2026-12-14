import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    ChevronLeft,
    ChevronRight,
    ImageIcon,
    Images,
} from 'lucide-react';
import { useState } from 'react';
import { PublicDetailSidebar } from '@/components/public-detail-sidebar';
import { PublicFooter } from '@/components/public-footer';
import { PublicHeader } from '@/components/public-header';
import { PwaInstallPrompt } from '@/components/pwa-install-prompt';
import { ShimmerImage } from '@/components/shimmer-image';
import { SocialShareBar } from '@/components/social-share-bar';
import type { NewsItem } from '@/types/news';
import type { GalleryItem } from './index';

interface PublicGalleryShowProps {
    gallery: GalleryItem;
    relatedNews: NewsItem[];
    popularNews: NewsItem[];
    latestGalleries: GalleryItem[];
}

export default function PublicGalleryShow({
    gallery,
    relatedNews = [],
    popularNews = [],
    latestGalleries = [],
}: PublicGalleryShowProps) {
    const { school } = usePage<{ school?: { name?: string } }>().props;
    const schoolName = school?.name || 'Sekolah Digital';

    const [activePhotoIdx, setActivePhotoIdx] = useState(0);

    const allPhotos =
        gallery.images_urls && gallery.images_urls.length > 0
            ? gallery.images_urls
            : gallery.image_url
              ? [gallery.image_url]
              : [];

    const currentPhoto = allPhotos[activePhotoIdx] || allPhotos[0];

    return (
        <>
            <Head title={`${gallery.title} — Galeri ${schoolName}`}>
                <meta property="og:title" content={gallery.title} />
                <meta
                    property="og:description"
                    content={gallery.description || `Album foto kegiatan ${gallery.title}`}
                />
                {currentPhoto && <meta property="og:image" content={currentPhoto} />}
            </Head>

            <div className="min-h-screen bg-page-gradient flex flex-col">
                <PublicHeader />

                <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
                    {/* Breadcrumb & Back Link */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <Link
                            href="/galeri"
                            className="inline-flex items-center gap-2 rounded-xl border border-gray-200/80 bg-white/90 px-3.5 py-2 text-xs font-bold text-gray-700 shadow-xs transition-all hover:border-[var(--brand-primary,#FF6B35)] hover:text-[var(--brand-primary,#FF6B35)] dark:border-white/10 dark:bg-[#18122B]/90 dark:text-gray-200"
                        >
                            <ArrowLeft className="size-3.5" />
                            <span>Kembali ke Galeri</span>
                        </Link>

                        <nav className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                            <Link href="/" className="hover:text-[var(--brand-primary,#FF6B35)]">
                                Beranda
                            </Link>
                            <span>/</span>
                            <Link href="/galeri" className="hover:text-[var(--brand-primary,#FF6B35)]">
                                Galeri
                            </Link>
                            {gallery.category && (
                                <>
                                    <span>/</span>
                                    <span className="font-semibold text-[var(--brand-primary,#FF6B35)]">
                                        {gallery.category}
                                    </span>
                                </>
                            )}
                        </nav>
                    </div>

                    {/* 2-Column Layout: 75% (9 cols) Main Gallery + 25% (3 cols) Sidebar */}
                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                        <article className="overflow-hidden rounded-[28px] border border-gray-200/80 bg-white shadow-[0_12px_40px_rgb(0,0,0,0.05)] lg:col-span-9 dark:border-white/[0.08] dark:bg-[#18122B]">
                        <div className="p-6 pb-5 sm:p-8 sm:pb-6">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold text-[var(--brand-primary,#FF6B35)] dark:bg-orange-950/70 dark:text-[#FFA07A]">
                                    {gallery.category}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                                    <Calendar className="size-3.5 text-[var(--brand-primary,#FF6B35)]" />
                                    {gallery.formatted_date}
                                </span>
                                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-700 dark:bg-white/[0.07] dark:text-gray-200">
                                    <Images className="size-3.5 text-[var(--brand-primary,#FF6B35)]" />
                                    <span>{allPhotos.length} Foto</span>
                                </span>
                            </div>

                            <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight text-gray-900 sm:text-3xl dark:text-white">
                                {gallery.title}
                            </h1>

                            {gallery.description && (
                                <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                                    {gallery.description}
                                </p>
                            )}
                        </div>

                        {/* Social Share Strip */}
                        <SocialShareBar
                            type="gallery"
                            item={gallery}
                            className="border-t border-gray-100 px-6 sm:px-8 dark:border-gray-800"
                        />

                        {/* Photo Viewer + Thumbnails */}
                        <div className="space-y-5 p-6 sm:p-8">
                            {currentPhoto ? (
                                <div className="relative min-h-64 overflow-hidden rounded-2xl bg-black/95">
                                    <ShimmerImage
                                        src={currentPhoto}
                                        alt={gallery.title}
                                        wrapperClassName="relative min-h-64 w-full overflow-hidden"
                                        className="mx-auto max-h-[68vh] w-full object-contain"
                                        loading="eager"
                                    />

                                    {allPhotos.length > 1 && (
                                        <>
                                            <span className="absolute right-3 bottom-3 z-20 rounded-lg bg-black/75 px-3 py-1 text-xs font-black text-white backdrop-blur-xs">
                                                {activePhotoIdx + 1} / {allPhotos.length} Foto
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setActivePhotoIdx((prev) =>
                                                        prev > 0 ? prev - 1 : allPhotos.length - 1,
                                                    )
                                                }
                                                className="absolute top-1/2 left-3 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                                            >
                                                <ChevronLeft className="size-5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setActivePhotoIdx((prev) =>
                                                        prev < allPhotos.length - 1 ? prev + 1 : 0,
                                                    )
                                                }
                                                className="absolute top-1/2 right-3 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                                            >
                                                <ChevronRight className="size-5" />
                                            </button>
                                        </>
                                    )}
                                </div>
                            ) : (
                                <div className="flex h-64 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-gray-900">
                                    <ImageIcon className="size-12" />
                                </div>
                            )}

                            {/* Thumbnail Grid */}
                            {allPhotos.length > 1 && (
                                <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 md:grid-cols-8">
                                    {allPhotos.map((imgUrl, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setActivePhotoIdx(idx)}
                                            className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                                                activePhotoIdx === idx
                                                    ? 'border-[#FF6B35] ring-2 ring-orange-200 dark:ring-orange-900'
                                                    : 'border-transparent opacity-65 hover:opacity-100'
                                            }`}
                                        >
                                            <ShimmerImage
                                                src={imgUrl}
                                                alt={`Foto ${idx + 1}`}
                                                className="size-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Galeri Lainnya di Bawah Detail Galeri */}
                            {latestGalleries.length > 0 && (
                                <div className="mt-8 border-t border-gray-100 pt-6 dark:border-gray-800">
                                    <div className="mb-4 flex items-center justify-between gap-2">
                                        <div>
                                            <h4 className="text-sm font-black text-gray-900 dark:text-white">
                                                Galeri Kegiatan Lainnya
                                            </h4>
                                            <p className="text-[11px] text-gray-500 dark:text-gray-400">
                                                Lihat album dokumentasi kegiatan sekolah lainnya
                                            </p>
                                        </div>
                                        <Link
                                            href="/galeri"
                                            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary,#FF6B35)] hover:underline"
                                        >
                                            <span>Semua Galeri</span>
                                            <ArrowRight className="size-3.5" />
                                        </Link>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                        {latestGalleries.slice(0, 3).map((item) => {
                                            const count =
                                                item.images_urls?.length ||
                                                (item.image_url ? 1 : 0);
                                            const gSlug =
                                                (item as GalleryItem & { slug?: string }).slug ||
                                                `${(item.title || 'galeri')
                                                    .toLowerCase()
                                                    .replace(/[^a-z0-9]+/g, '-')
                                                    .replace(/(^-|-$)/g, '')}-${item.id}`;
                                            return (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    onClick={() =>
                                                        router.visit(
                                                            `/galeri/${encodeURIComponent(gSlug)}`,
                                                        )
                                                    }
                                                    className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-primary,#FF6B35)]/50 hover:shadow-md dark:border-white/[0.08] dark:bg-[#130E24]"
                                                >
                                                    <div className="relative h-32 w-full overflow-hidden bg-gray-100 dark:bg-gray-900">
                                                        {item.image_url ? (
                                                            <ShimmerImage
                                                                src={item.image_url}
                                                                alt={item.title}
                                                                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                            />
                                                        ) : (
                                                            <div className="flex size-full items-center justify-center text-gray-400">
                                                                <ImageIcon className="size-7" />
                                                            </div>
                                                        )}
                                                        <span className="absolute right-2 bottom-2 z-20 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                                                            <Images className="size-2.5 text-[#FF6B35]" />
                                                            {count} Foto
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-1 flex-col p-3.5">
                                                        <span className="text-[10px] font-bold text-[var(--brand-primary,#FF6B35)]">
                                                            {item.category}
                                                        </span>
                                                        <h5 className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug text-gray-900 transition-colors group-hover:text-[var(--brand-primary,#FF6B35)] dark:text-white">
                                                            {item.title}
                                                        </h5>
                                                        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[11px] font-bold text-[var(--brand-primary,#FF6B35)]">
                                                            <span>Lihat Album</span>
                                                            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                                                        </span>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </article>

                        <div className="lg:col-span-3">
                            <PublicDetailSidebar
                                categoryName={gallery.category}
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

PublicGalleryShow.layout = (page: React.ReactNode) => page;
