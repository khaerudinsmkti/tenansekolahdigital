import { Image as ImageIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface ShimmerImageProps {
    src: string;
    alt: string;
    className?: string;
    wrapperClassName?: string;
    loading?: 'lazy' | 'eager';
}

export function ShimmerImage({
    src,
    alt,
    className = 'h-full w-full object-cover',
    wrapperClassName = 'relative h-full w-full overflow-hidden',
    loading = 'lazy',
}: ShimmerImageProps) {
    const imgRef = useRef<HTMLImageElement | null>(null);
    const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

    useEffect(() => {
        setStatus('loading');
        if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
            setStatus('loaded');
        }
    }, [src]);

    return (
        <div className={wrapperClassName}>
            {/* Shimmer Skeleton Overlay */}
            {status === 'loading' && (
                <div
                    aria-hidden="true"
                    className="animate-shimmer absolute inset-0 z-10 flex items-center justify-center"
                >
                    <ImageIcon className="size-7 text-gray-300/70 dark:text-gray-600/60" />
                </div>
            )}

            {status === 'error' ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gray-100 text-gray-400 dark:bg-gray-900 dark:text-gray-600">
                    <ImageIcon className="size-8" />
                </div>
            ) : (
                <img
                    ref={imgRef}
                    src={src}
                    alt={alt}
                    loading={loading}
                    decoding="async"
                    onLoad={() => setStatus('loaded')}
                    onError={() => setStatus('error')}
                    className={`${className} transition-opacity duration-500 ${
                        status === 'loaded' ? 'opacity-100' : 'opacity-0'
                    }`}
                />
            )}
        </div>
    );
}
