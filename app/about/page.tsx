'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Camera, AlertTriangle, CheckCircle2, FileText } from 'lucide-react';
import { Reveal } from '@/components/animation/reveal';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { getAllProducts } from '@/domains/products/adapter';
import {
  PRODUCT_MEDIA,
  STOREFRONT_CAMPAIGN_MEDIA,
  SUPPLIED_ORIGINALS_AUDIT,
} from '@/domains/products/media';
import { formatPriceMinor } from '@/lib/utils';

const PROVENANCE_PRINCIPLES = [
  {
    index: '01',
    title: 'Unofficial Demonstration Scope',
    body: 'This storefront is a private creative concept study built for portfolio and client presentation. It is not affiliated with or endorsed by Rupnagar Organics or Daisy Organic. All cart, wishlist, and checkout interactions run locally with synthetic values — no genuine orders, payments, or customer data are processed.',
  },
  {
    index: '02',
    title: 'Marketplace Listing Provenance',
    body: 'Product names, pack sizes, seller-reported botanical notes, and baseline INR reference figures originate from public TradeIndia listings attributed to Rupnagar Organics (Arambagh, Hooghly, West Bengal). Unrelated name collisions and unassociated listings such as SKYELLA are excluded.',
  },
  {
    index: '03',
    title: 'Zero Fabricated Claims or Labels',
    body: 'No clinical trials, organic certifications, consumer reviews, complete INCI lists, directions for use, or consumer MRP have been invented. Where listings conflict — notably Cream vs Gel on Anti Acne and Shampoo vs Oil on Hair Fall Resistance — both facts are preserved.',
  },
] as const;

export default function AboutPage() {
  const [wholesaleOpen, setWholesaleOpen] = useState(false);
  const products = Object.values(getAllProducts());
  const mediaEntries = Object.values(PRODUCT_MEDIA);

  return (
    <div className="bg-[#FAF8F4] text-[#242126]">
      {/* Page Header */}
      <section className="border-b border-[rgba(36,33,38,0.12)] pt-6 pb-14 md:pb-20">
        <div className="container">
          <nav className="breadcrumb mb-6" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About This Demo</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <Reveal>
              <p className="eyebrow mb-4 text-[#5E5661]">
                <span>Transparency &amp; Product Records</span>
              </p>
              <h1 className="display-2 max-w-[13ch]">
                About this <em>demonstration.</em>
              </h1>
              <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-[#5E5661]">
                Every research record, media classification, format ambiguity, and photography rights prerequisite lives here so the customer-facing storefront remains calm and uncluttered.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#E8D9F4]/40">
              <Image
                src={STOREFRONT_CAMPAIGN_MEDIA.hero.desktop}
                alt={STOREFRONT_CAMPAIGN_MEDIA.hero.alt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-right"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="section border-b border-[rgba(36,33,38,0.12)]" id="provenance" aria-labelledby="provenance-heading">
        <div className="container">
          <Reveal trigger="view" className="mb-10 max-w-[44ch]">
            <p className="eyebrow mb-3 text-[#5E5661]">Research Methodology</p>
            <h2 id="provenance-heading" className="title-1">
              Honest sourcing, <em>clear boundaries.</em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PROVENANCE_PRINCIPLES.map((item) => (
              <article key={item.index} className="border-t border-[rgba(36,33,38,0.2)] pt-5">
                <span className="font-display text-2xl text-[#59376B]">{item.index}</span>
                <h3 className="mt-2 font-display text-2xl font-normal text-[#242126]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5661]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Photography Rights & Media Classification */}
      <section className="section border-b border-[rgba(36,33,38,0.12)] bg-[#F1EAE1]/55" id="photography" aria-labelledby="photography-heading">
        <div className="container">
          <Reveal trigger="view" className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="eyebrow mb-3 text-[#59376B]">
                <Camera size={13} aria-hidden="true" />
                <span>Photography Rights &amp; Acquisition Checklist</span>
              </p>
              <h2 id="photography-heading" className="title-1">
                Product identity &amp; <em>packshot status.</em>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#5E5661] lg:justify-self-end lg:max-w-[46ch]">
              All 17 image files provided inside <code>public/assets/products/originals/</code> remain untouched and are classified transparently below: genuine raw supplier photos for <strong>P001 &amp; P002</strong>, AI studio renders matching genuine packaging for <strong>P001–P003</strong>, AI packaging concepts for <strong>P004–P005</strong> plus exploratory preview items, and two omitted duplicate/garbled assets.
            </p>
          </Reveal>

          <div className="overflow-x-auto border border-[rgba(36,33,38,0.14)] bg-[#FAF8F4]">
            <table className="w-full min-w-[46rem] border-collapse text-left font-ui text-xs text-[#242126]">
              <thead>
                <tr className="border-b border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]/60 text-[0.65rem] uppercase tracking-[0.12em] text-[#5E5661]">
                  <th className="px-4 py-3.5 font-semibold">Internal ID</th>
                  <th className="px-4 py-3.5 font-semibold">Product &amp; Format</th>
                  <th className="px-4 py-3.5 font-semibold">Search-Index Visual Observation</th>
                  <th className="px-4 py-3.5 font-semibold">Media Classification</th>
                  <th className="px-4 py-3.5 font-semibold">Authorization Prerequisite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(36,33,38,0.1)]">
                {mediaEntries.map((media) => {
                  const product = products.find((p) => p.id === media.id);
                  return (
                    <tr key={media.id} className="align-top">
                      <td className="px-4 py-4 font-semibold text-[#59376B] whitespace-nowrap">
                        {media.id}
                      </td>
                      <td className="px-4 py-4">
                        <Link
                          href={`/product/${product?.slug ?? ''}`}
                          className="font-display text-lg leading-tight text-[#242126] hover:text-[#59376B]"
                        >
                          {product?.displayName ?? media.id}
                        </Link>
                        <span className="mt-1 block text-[0.6875rem] text-[#5E5661]">
                          {product?.packSize.value} {product?.packSize.unit} · {product?.format.listed}
                          {product?.format.conflict ? ' (conflict documented)' : ''} ·{' '}
                          {product ? formatPriceMinor(product.price.amountMinor) : ''} demo
                        </span>
                      </td>
                      <td className="px-4 py-4 max-w-[26rem] leading-relaxed text-[#5E5661]">
                        {media.searchIndexObservation}
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-medium text-[#242126]">
                          <FileText size={12} className="text-[#59376B]" aria-hidden="true" />
                          {media.visualOriginBadge}
                        </span>
                        <span className="mt-1 block text-[0.625rem] uppercase tracking-[0.08em] text-[#5E5661]">
                          {media.mediaClassification}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${
                            media.genuinePhotoObtained ? 'text-[#435B3A]' : 'text-[#8A5A18]'
                          }`}
                        >
                          {media.genuinePhotoObtained ? (
                            <CheckCircle2 size={13} aria-hidden="true" />
                          ) : (
                            <AlertTriangle size={13} aria-hidden="true" />
                          )}
                          {media.genuinePhotoObtained
                            ? 'Raw packshot integrated (license confirmation pending)'
                            : 'AI studio / concept visual integrated'}
                        </span>
                        <span className="mt-1 block text-[0.6875rem] text-[#5E5661]">
                          {media.supplierAccessStatus}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Complete 17-File Owner-Supplied Originals Inventory */}
          <div className="mt-10 overflow-x-auto border border-[rgba(36,33,38,0.14)] bg-[#FAF8F4]">
            <div className="border-b border-[rgba(36,33,38,0.14)] bg-[#E8D9F4]/35 px-4 py-3">
              <h3 className="font-display text-lg text-[#242126]">
                Supplied Source Folder Inventory (17 Files Preserved Untouched)
              </h3>
            </div>
            <table className="w-full min-w-[46rem] border-collapse text-left font-ui text-xs text-[#242126]">
              <thead>
                <tr className="border-b border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]/60 text-[0.65rem] uppercase tracking-[0.12em] text-[#5E5661]">
                  <th className="px-4 py-3 font-semibold">Original Filename</th>
                  <th className="px-4 py-3 font-semibold">Classification</th>
                  <th className="px-4 py-3 font-semibold">Mapping</th>
                  <th className="px-4 py-3 font-semibold">Processing &amp; Storefront Usage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(36,33,38,0.1)]">
                {SUPPLIED_ORIGINALS_AUDIT.map((row) => (
                  <tr key={row.file} className="align-top">
                    <td className="px-4 py-3 font-mono text-[0.7rem] text-[#59376B]">{row.file}</td>
                    <td className="px-4 py-3 font-medium">{row.kind}</td>
                    <td className="px-4 py-3 text-[#5E5661]">{row.targetSku}</td>
                    <td className="px-4 py-3 text-[#5E5661] leading-relaxed">{row.disposition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Product-Specific Uncertainties & Creative Documentation */}
      <section className="section border-b border-[rgba(36,33,38,0.12)]" aria-labelledby="uncertainties-heading">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3 text-[#5E5661]">Open Confirmations</p>
            <h2 id="uncertainties-heading" className="title-1 mb-6">
              Product-specific <em>notes.</em>
            </h2>
            <div className="space-y-4">
              {products.map((product) => (
                <div key={product.id} className="border-b border-[rgba(36,33,38,0.1)] pb-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <Link
                      href={`/product/${product.slug}`}
                      className="font-display text-xl text-[#242126] hover:text-[#59376B]"
                    >
                      {product.displayName}
                    </Link>
                    <span className="font-ui text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#5E5661]">
                      {product.id}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E5661]">
                    {product.conflictingInformation.length > 0
                      ? product.conflictingInformation.join(' ')
                      : `Listing identifies ${product.format.listed.toLowerCase()} (${product.packSize.value} ${product.packSize.unit}). Full INCI, directions, and consumer MRP remain unverified.`}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Creative Asset Summary + Wholesale Demonstration */}
          <div id="wholesale" className="flex flex-col justify-between gap-8 bg-[#242126] p-8 text-[#FAF8F4] md:p-10">
            <div>
              <p className="eyebrow mb-3 text-[#E6D9F2]">
                <span>Wholesale &amp; Creative Documentation</span>
              </p>
              <h2 className="display-3 text-[#FAF8F4]">
                A quieter kind <em>of shelf.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D8CFD9]">
                All campaign scenes, botanical textures, and studio emulsion photography are original unlicensed concept direction stored in the centralized media registry (<code>app/domains/products/media.ts</code>) ready to accept authorized transparent packshots without altering layout components.
              </p>

              <ul className="mt-6 divide-y divide-white/15 border-t border-b border-white/15 text-xs">
                <li className="flex justify-between gap-4 py-3">
                  <span className="text-[#D8CFD9]">Registered range</span>
                  <span className="font-semibold">5 formulations (Face &amp; Hair)</span>
                </li>
                <li className="flex justify-between gap-4 py-3">
                  <span className="text-[#D8CFD9]">Marketplace MOQ note</span>
                  <span className="font-semibold">100 pcs listed (unconfirmed)</span>
                </li>
                <li className="flex justify-between gap-4 py-3">
                  <span className="text-[#D8CFD9]">Packshot integration readiness</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#C8D4BC]">
                    <CheckCircle2 size={13} aria-hidden="true" /> Registry ready
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Dialog open={wholesaleOpen} onOpenChange={setWholesaleOpen}>
                <DialogTrigger asChild>
                  <button className="button button--campaign" type="button">
                    Open Wholesale Enquiry
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </DialogTrigger>
                <DialogContent
                  title="Wholesale demonstration"
                  description="An illustrative concept dialog — no message or commercial enquiry is transmitted."
                  footer={<Button variant="outline" onClick={() => setWholesaleOpen(false)}>Close</Button>}
                >
                  <div className="space-y-3 text-sm leading-relaxed text-[#5E5661]">
                    <p>
                      In an authorized deployment, stockists would request confirmed INCI documentation, consumer pricing, and packshot sheets directly from Rupnagar Organics.
                    </p>
                    <p>
                      No enquiry is submitted here and no customer information is collected.
                    </p>
                  </div>
                </DialogContent>
              </Dialog>

              <Link href="/shop" className="button button--outline !border-white/40 !text-[#FAF8F4] hover:!bg-[#FAF8F4] hover:!text-[#242126]">
                Browse Shop
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
