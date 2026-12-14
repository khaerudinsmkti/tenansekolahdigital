import { ArrowRight, Calendar, Newspaper } from 'lucide-react';
import { ShimmerImage } from '@/components/shimmer-image';
import type { NewsItem } from '@/types/news';

interface RelatedNewsSectionProps {
    currentNews: NewsItem;
    candidates: NewsItem[];
    onSelect: (item: NewsItem) => void;
}

export function RelatedNewsSection({
    currentNews,
    candidates,
    onSelect,
}: RelatedNewsSectionProps) {
    const currentCategoryId = currentNews.category_id ?? currentNews.category?.id ?? null;

    const related = candidates
        .filter((item) => {
            if (item.id === currentNews.id) return false;
            if (!currentCategoryId) return false;
            const itemCatId = item.category_id ?? item.category?.id ?? null;
            return itemCatId !== null && Number(itemCatId) === Number(currentCategoryId);
        })
        .slice(0, 3);

    if (related.length === 0) {
        return null;
    }

    return (
        <div className="mt-8 border-t border-gray-100 pt-6 dark:border-gray-800">
            <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                    <h4 className="text-sm font-black text-gray-900 dark:text-white">
                        Berita Lainnya{currentNews.category?.name ? ` — ${currentNews.category.name}` : ''}
                    </h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">
                        Artikel sejenis dalam kategori yang sama
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {related.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelect(item)}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-primary,#FF6B35)]/50 hover:shadow-md dark:border-white/[0.08] dark:bg-[#130E24]"
                    >
                        <div className="relative h-28 w-full overflow-hidden bg-gradient-to-tr from-orange-100 via-amber-50 to-teal-50 dark:from-gray-900 dark:via-purple-950/30 dark:to-gray-800">
                            {item.image_url ? (
                                <ShimmerImage
                                    src={item.image_url}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center text-[var(--brand-primary,#FF6B35)]/70">
                                    <Newspaper className="size-6" />
                                </div>
                            )}
                            <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                            <span className="absolute bottom-2 left-2 z-30 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white/95 backdrop-blur-sm">
                                <Calendar className="size-2.5 text-amber-300" />
                                {item.formatted_date}
                            </span>
                        </div>

                        <div className="flex flex-1 flex-col p-3">
                            <h5 className="line-clamp-2 text-xs font-extrabold leading-snug text-gray-900 transition-colors group-hover:text-[var(--brand-primary,#FF6B35)] dark:text-white">
                                {item.title}
                            </h5>
                            <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[11px] font-bold text-[var(--brand-primary,#FF6B35)]">
                                <span>Baca</span>
                                <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                            </span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
