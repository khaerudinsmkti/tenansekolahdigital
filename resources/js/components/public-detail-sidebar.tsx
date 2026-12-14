import { Link } from '@inertiajs/react';
import { Calendar, Eye, Flame, ImageIcon, Images, Newspaper } from 'lucide-react';
import { ShimmerImage } from '@/components/shimmer-image';
import type { GalleryItem } from '@/pages/gallery';
import type { NewsItem } from '@/types/news';

interface PublicDetailSidebarProps {
    categoryName?: string | null;
    relatedNews: NewsItem[];
    popularNews: NewsItem[];
    latestGalleries: GalleryItem[];
}

function getNewsHref(item: NewsItem): string {
    return `/berita/${encodeURIComponent(item.slug || String(item.id))}`;
}

function getGalleryHref(item: GalleryItem): string {
    const slug = (item as GalleryItem & { slug?: string }).slug;
    if (slug) return `/galeri/${encodeURIComponent(slug)}`;
    if (item.title) {
        const generated = `${item.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')}-${item.id}`;
        return `/galeri/${encodeURIComponent(generated)}`;
    }
    return `/galeri/${item.id}`;
}

export function PublicDetailSidebar({
    categoryName,
    relatedNews = [],
    popularNews = [],
    latestGalleries = [],
}: PublicDetailSidebarProps) {
    return (
        <aside className="space-y-6 lg:sticky lg:top-24">
            {/* 1. Berita Lainnya dalam Satu Kategori (5 list) */}
            <section className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:border-white/[0.08] dark:bg-[#18122B]">
                <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                    <div className="flex size-7 items-center justify-center rounded-xl bg-orange-100 text-[var(--brand-primary,#FF6B35)] dark:bg-orange-950/60">
                        <Newspaper className="size-3.5" />
                    </div>
                    <div className="min-w-0">
                        <h3 className="truncate text-xs font-black tracking-wide text-gray-900 uppercase dark:text-white">
                            Berita Sejenis
                        </h3>
                        {categoryName && (
                            <p className="truncate text-[10px] font-semibold text-[var(--brand-primary,#FF6B35)]">
                                {categoryName}
                            </p>
                        )}
                    </div>
                </div>

                {relatedNews.length === 0 ? (
                    <p className="py-3 text-center text-xs text-gray-400">
                        Belum ada berita lain dalam kategori ini.
                    </p>
                ) : (
                    <div className="divide-y divide-gray-100 dark:divide-white/[0.06]">
                        {relatedNews.slice(0, 5).map((item) => (
                            <Link
                                key={item.id}
                                href={getNewsHref(item)}
                                className="group flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                            >
                                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-orange-50 dark:bg-gray-900">
                                    {item.image_url ? (
                                        <ShimmerImage
                                            src={item.image_url}
                                            alt={item.title}
                                            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex size-full items-center justify-center text-[var(--brand-primary,#FF6B35)]/70">
                                            <Newspaper className="size-4" />
                                        </div>
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="line-clamp-2 text-xs font-bold leading-snug text-gray-900 transition-colors group-hover:text-[var(--brand-primary,#FF6B35)] dark:text-white">
                                        {item.title}
                                    </h4>
                                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-gray-400">
                                        <Calendar className="size-2.5" />
                                        {item.formatted_date}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>

            {/* 2. Berita Paling Banyak Dilihat (5 list) */}
            <section className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:border-white/[0.08] dark:bg-[#18122B]">
                <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                    <div className="flex size-7 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
                        <Flame className="size-3.5" />
                    </div>
                    <div>
                        <h3 className="text-xs font-black tracking-wide text-gray-900 uppercase dark:text-white">
                            Paling Banyak Dilihat
                        </h3>
                        <p className="text-[10px] text-gray-400">Berita terpopuler sekolah</p>
                    </div>
                </div>

                {popularNews.length === 0 ? (
                    <p className="py-3 text-center text-xs text-gray-400">Belum ada berita.</p>
                ) : (
                    <div className="divide-y divide-gray-100 dark:divide-white/[0.06]">
                        {popularNews.slice(0, 5).map((item, idx) => (
                            <Link
                                key={item.id}
                                href={getNewsHref(item)}
                                className="group flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                            >
                                <span
                                    className={`flex size-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-black ${
                                        idx === 0
                                            ? 'bg-[var(--brand-primary,#FF6B35)] text-white shadow-xs'
                                            : 'bg-gray-100 text-gray-600 dark:bg-white/[0.07] dark:text-gray-300'
                                    }`}
                                >
                                    {idx + 1}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <h4 className="line-clamp-2 text-xs font-bold leading-snug text-gray-900 transition-colors group-hover:text-[var(--brand-primary,#FF6B35)] dark:text-white">
                                        {item.title}
                                    </h4>
                                    <div className="mt-1 flex items-center gap-2 text-[10px] font-semibold text-gray-400">
                                        <span className="inline-flex items-center gap-1 text-[var(--brand-primary,#FF6B35)]">
                                            <Eye className="size-2.5" />
                                            {item.views_count ?? 0} dilihat
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>

            {/* 3. Galeri Terbaru */}
            <section className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:border-white/[0.08] dark:bg-[#18122B]">
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                    <div className="flex items-center gap-2">
                        <div className="flex size-7 items-center justify-center rounded-xl bg-teal-100 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                            <Images className="size-3.5" />
                        </div>
                        <div>
                            <h3 className="text-xs font-black tracking-wide text-gray-900 uppercase dark:text-white">
                                Galeri Terbaru
                            </h3>
                            <p className="text-[10px] text-gray-400">Dokumentasi kegiatan</p>
                        </div>
                    </div>
                    <Link
                        href="/galeri"
                        className="text-[10px] font-bold text-[var(--brand-primary,#FF6B35)] hover:underline"
                    >
                        Semua
                    </Link>
                </div>

                {latestGalleries.length === 0 ? (
                    <p className="py-3 text-center text-xs text-gray-400">
                        Belum ada galeri terbaru.
                    </p>
                ) : (
                    <div className="space-y-3">
                        {latestGalleries.map((gItem) => {
                            const count =
                                gItem.images_urls?.length || (gItem.image_url ? 1 : 0);
                            return (
                                <Link
                                    key={gItem.id}
                                    href={getGalleryHref(gItem)}
                                    className="group block overflow-hidden rounded-2xl border border-gray-100 bg-gray-50/70 transition-all hover:border-[var(--brand-primary,#FF6B35)]/40 hover:shadow-xs dark:border-white/[0.06] dark:bg-[#130E24]"
                                >
                                    <div className="relative h-28 w-full overflow-hidden bg-gray-100 dark:bg-gray-900">
                                        {gItem.image_url ? (
                                            <ShimmerImage
                                                src={gItem.image_url}
                                                alt={gItem.title}
                                                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex size-full items-center justify-center text-gray-400">
                                                <ImageIcon className="size-6" />
                                            </div>
                                        )}
                                        <span className="absolute right-2 bottom-2 z-20 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                                            <Images className="size-2.5 text-[#FF6B35]" />
                                            {count} Foto
                                        </span>
                                    </div>
                                    <div className="p-2.5">
                                        <h4 className="line-clamp-2 text-xs font-bold leading-snug text-gray-900 transition-colors group-hover:text-[var(--brand-primary,#FF6B35)] dark:text-white">
                                            {gItem.title}
                                        </h4>
                                        <span className="mt-1 block text-[10px] text-gray-400">
                                            {gItem.formatted_date}
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </section>
        </aside>
    );
}
