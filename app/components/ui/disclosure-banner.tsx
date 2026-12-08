export function DisclosureBanner() {
  return (
    <div
      className="fixed inset-x-0 top-0 z-header flex items-center justify-center bg-botanical-sage text-editorial-ink text-xs uppercase tracking-wider"
      role="status"
      aria-label="Disclosure banner"
    >
      <span className="px-4 py-2">
        Unofficial private demonstration. Not for commercial use.
      </span>
    </div>
  );
}