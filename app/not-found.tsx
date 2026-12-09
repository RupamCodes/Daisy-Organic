import Image from 'next/image';
import Link from 'next/link';
import { Rosette } from '@/components/ui/rosette';
import { STOREFRONT_CAMPAIGN_MEDIA } from '@/domains/products/media';

export default function NotFound() {
  return (
    <div className="relative grid min-h-[calc(100svh-var(--header-height)-var(--announcement-height))] place-items-center overflow-hidden bg-[#E8D9F4]/45 px-6 py-16">
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <Image
          src={STOREFRONT_CAMPAIGN_MEDIA.hero.desktop}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <Rosette style={{ position: 'absolute', width: 'min(48rem, 80vw)', right: '-14%', top: '50%', transform: 'translateY(-50%)', color: 'var(--deep-orchid)', opacity: 0.16 }} />

      <div className="relative z-10 max-w-[52ch] rounded-[28px] border border-[rgba(36,33,38,0.12)] bg-[#FAF8F4]/94 p-10 text-center shadow-[0_24px_60px_rgba(89,55,107,0.12)] backdrop-blur-md">
        <p className="eyebrow justify-center mb-6">
          <span className="eyebrow__index">404</span>
          <span>Not found</span>
        </p>
        <h1 className="display-2 mb-4">This page<br /><em>doesn&apos;t bloom here.</em></h1>
        <p className="mb-8 text-sm leading-relaxed text-[#5E5661]">
          The page you were looking for does not exist in this demonstration. The collection, however, is right here.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link className="button button--primary" href="/">Return to the house</Link>
          <Link className="button button--outline" href="/shop">Shop the collection</Link>
        </div>
      </div>
    </div>
  );
}
