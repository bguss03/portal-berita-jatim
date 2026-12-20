import { useState } from 'react';

interface ArticleImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  isHero?: boolean;
}

export function ArticleImage({
  src,
  alt,
  width,
  height,
  isHero = false,
}: ArticleImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="flex size-full items-center justify-center bg-gray-6 text-xs font-medium text-ink-muted"
        role="img"
        aria-label={`Gambar tidak tersedia untuk: ${alt}`}
      >
        Foto tidak tersedia
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="block size-full object-cover"
      loading={isHero ? 'eager' : 'lazy'}
      decoding={isHero ? 'sync' : 'async'}
      fetchPriority={isHero ? 'high' : 'auto'}
      onError={() => setFailed(true)}
    />
  );
}
