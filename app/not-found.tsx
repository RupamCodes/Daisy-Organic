import Link from 'next/link';
import { Rosette } from '@/components/ui/rosette';

export default function NotFound() {
  return (
    <div style={{
      minHeight: 'calc(100svh - var(--header-height) - var(--announcement-height))',
      display: 'grid',
      placeItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--surface-secondary)',
    }}>
      <Rosette style={{ position: 'absolute', width: 'min(50rem, 80vw)', right: '-15%', top: '50%', transform: 'translateY(-50%)', color: 'var(--deep-orchid)', opacity: 0.12 }} />

      <div style={{ position: 'relative', zIndex: 1, padding: 'var(--section)', textAlign: 'center', maxWidth: '52ch' }}>
        <p className="eyebrow" style={{ justifyContent: 'center', marginBottom: '1.5rem' }}>
          <span className="eyebrow__index">404</span>
          Not found
        </p>
        <h1 className="display-2" style={{ marginBottom: '1rem' }}>This page<br /><em>doesn&apos;t bloom here.</em></h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-small)', lineHeight: 1.6, marginBottom: '2rem' }}>
          The page you were looking for does not exist in this demonstration. The collection, however, is right here.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <Link className="button button--primary" href="/">Return to the house</Link>
          <Link className="button button--outline" href="/shop">Shop the collection</Link>
        </div>
      </div>
    </div>
  );
}
