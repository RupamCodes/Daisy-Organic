'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { getProductMedia } from '@/domains/products/media';
import { ProductArtMotif } from './joyful-botanicals';

interface ProductVisualProps {
  productId: string;
  mode?: 'primary' | 'thumbnail' | 'cutout' | 'detail';
  showPackStatus?: boolean;
  hoverRevealDetail?: boolean;
  priority?: boolean;
  eagerLoading?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Product-led joyful stage. Renders genuine authorized packshots full-bleed on pastel artwork
 * once supplied in `public/assets/products/originals/`; while pending authorization, frames clean
 * product-specific textures inside pastel vector artwork with a calm status note.
 */
export function ProductVisual({
  productId,
  mode = 'primary',
  showPackStatus = true,
  hoverRevealDetail = true,
  priority = false,
  eagerLoading = false,
  sizes = '(max-width: 768px) 100vw, 33vw',
  className = '',
}: ProductVisualProps) {
  const media = getProductMedia(productId);
  const isAuthorizedPackshot = media.rightsStatus === 'authorized-packshot';
  const src =
    mode === 'cutout'
      ? media.cutout
      : mode === 'thumbnail'
        ? media.thumb
        : mode === 'detail'
          ? media.detail
          : media.primary;

  const alt =
    mode === 'cutout'
      ? media.cutoutAlt
      : mode === 'detail'
        ? media.detailAlt
        : media.alt;

  if (isAuthorizedPackshot) {
    return (
      <div
        className={`product-visual relative h-full w-full overflow-hidden ${className}`}
        style={{ backgroundColor: media.softHex, '--pv-accent': media.accentHex, '--pv-soft': media.softHex } as CSSProperties}
      >
        <ProductArtMotif productId={productId} />
        <Image
          src={src}
          alt={alt}
          fill
          preload={priority}
          loading={eagerLoading ? 'eager' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          sizes={sizes}
          className="relative z-[1] object-contain p-5 drop-shadow-[0_20px_28px_rgba(36,33,38,0.16)] transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`product-visual relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor: media.softHex, '--pv-accent': media.accentHex, '--pv-soft': media.softHex } as CSSProperties}
    >
      {/* Joyful product-specific pastel SVG composition */}
      <ProductArtMotif productId={productId} />

      {/* Organic sculpted texture window with soft studio shadow */}
      <div className="absolute inset-[10%] z-[1] overflow-hidden rounded-[22px] bg-[#FAF8F4] shadow-[0_14px_30px_rgba(36,33,38,0.11)] transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:-translate-y-0.5">
        <Image
          src={src}
          alt={alt}
          fill
          preload={priority}
          loading={eagerLoading ? 'eager' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {hoverRevealDetail && mode === 'primary' && (
          <Image
            src={media.detail}
            alt=""
            fill
            loading={eagerLoading ? 'eager' : undefined}
            sizes={sizes}
            aria-hidden="true"
            className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
          />
        )}
      </div>

      {/* Discreet honest visual status note (does not clutter card) */}
      {showPackStatus && mode === 'primary' && (
        <span
          className="pointer-events-none absolute bottom-3 left-3 z-[3] inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4]/92 px-2.5 py-1 font-ui text-[0.58rem] font-semibold tracking-[0.06em] text-[#242126]/85 backdrop-blur-sm shadow-[0_4px_12px_rgba(36,33,38,0.06)]"
          title="Temporary texture study — authentic Daisy Organic packshot pending owner upload"
        >
          <span
            className="h-1.5 w-1.5 rounded-full shrink-0"
            style={{ backgroundColor: media.accentHex }}
            aria-hidden="true"
          />
          Texture study · Packshot pending
        </span>
      )}
    </div>
  );
}
