'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { getProductMedia } from '@/domains/products/media';

interface ProductVisualProps {
  productId: string;
  mode?: 'primary' | 'thumbnail' | 'cutout' | 'detail';
  showSilhouetteBadge?: boolean;
  hoverRevealDetail?: boolean;
  priority?: boolean;
  eagerLoading?: boolean;
  sizes?: string;
  className?: string;
  badgeText?: string;
}

/**
 * Authoritative product visual stage. Renders clean formulation/vessel studio imagery
 * from `/domains/products/media.ts` alongside an unbranded pack-silhouette badge so
 * products look unmistakably like cosmetics SKUs while authentic packshots remain pending.
 */
export function ProductVisual({
  productId,
  mode = 'primary',
  showSilhouetteBadge = false,
  hoverRevealDetail = true,
  priority = false,
  eagerLoading = false,
  sizes = '(max-width: 768px) 100vw, 33vw',
  className = '',
  badgeText = 'Form ref · Packshot pending',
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

  return (
    <div
      className={`product-visual relative h-full w-full overflow-hidden ${className}`}
      style={{ '--pv-accent': media.accentHex, '--pv-soft': media.softHex } as CSSProperties}
    >
      <Image
        src={src}
        alt={alt}
        fill
        preload={priority}
        loading={eagerLoading ? 'eager' : undefined}
        fetchPriority={priority ? 'high' : undefined}
        sizes={sizes}
        className={
          mode === 'cutout'
            ? 'object-contain p-5 drop-shadow-[0_18px_28px_rgba(36,33,38,0.22)] transition-transform duration-500 ease-out group-hover:scale-105'
            : 'object-cover transition-transform duration-700 ease-out group-hover:scale-105'
        }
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

      {/* Subtle architectural pack-silhouette miniature pinned in bottom-left studio box */}
      {showSilhouetteBadge && mode !== 'cutout' && (
        <div
          className="pointer-events-none absolute bottom-3 left-3 z-[3] flex items-center gap-2 border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4]/92 px-2 py-1.5 backdrop-blur-md shadow-[0_6px_18px_rgba(36,33,38,0.08)]"
          title="Unbranded pack geometry reference — official Daisy Organic photograph pending authorization"
        >
          <span className="relative h-8 w-6 shrink-0 overflow-hidden bg-[#F1EAE1]/70">
            <Image
              src={media.cutout}
              alt=""
              fill
              loading={eagerLoading ? 'eager' : undefined}
              sizes="36px"
              className="object-contain p-0.5"
            />
          </span>
          <span className="font-ui text-[0.58rem] font-semibold uppercase tracking-[0.11em] text-[#242126]">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  );
}
