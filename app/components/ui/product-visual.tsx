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
 * Product-led pastel showcase frame. Renders genuine owner-supplied packshots, AI studio renders,
 * or clearly disclosed AI packaging concepts from `media.ts`, wrapped in per-SKU pastel accents.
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

  // Crossfade to white seamless packshot or label macro on P001-P003 (matching 4:5 portrait ratio)
  const canHoverSwapDetail =
    hoverRevealDetail &&
    mode === 'primary' &&
    (media.mediaOriginKind === 'genuine-and-ai-studio' || media.mediaOriginKind === 'ai-studio-verified-sku');

  return (
    <div
      className={`product-visual relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor: media.softHex, '--pv-accent': media.accentHex, '--pv-soft': media.softHex } as CSSProperties}
    >
      {/* Joyful product-specific pastel SVG composition framing the studio shot */}
      <ProductArtMotif productId={productId} />

      {/* Crisp 4:5 studio product window with delicate botanical inset border */}
      <div className="absolute inset-[6.5%] z-[1] overflow-hidden rounded-[18px] bg-[#FAF8F4] shadow-[0_14px_30px_rgba(36,33,38,0.11)] transition-transform duration-500 ease-out group-hover:scale-[1.025] group-hover:-translate-y-0.5">
        <Image
          src={src}
          alt={alt}
          fill
          preload={priority}
          loading={eagerLoading ? 'eager' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {canHoverSwapDetail && (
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

      {/* Concise transparent visual provenance chip */}
      {showPackStatus && mode === 'primary' && (
        <span
          className="pointer-events-none absolute bottom-3 left-3 z-[3] inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4]/92 px-2.5 py-1 font-ui text-[0.58rem] font-semibold tracking-[0.06em] text-[#242126]/90 backdrop-blur-sm shadow-[0_4px_12px_rgba(36,33,38,0.08)]"
          title={media.sourceOriginSummary}
        >
          <span
            className="h-1.5 w-1.5 rounded-full shrink-0"
            style={{ backgroundColor: media.accentHex }}
            aria-hidden="true"
          />
          {media.visualOriginBadge}
        </span>
      )}
    </div>
  );
}
