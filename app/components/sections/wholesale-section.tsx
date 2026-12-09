'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animation/reveal';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Rosette } from '@/components/ui/rosette';

export function WholesaleSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="section wholesale" id="wholesale" aria-labelledby="wholesale-title">
      <div className="wholesale__campaign" aria-hidden="true">
        <Image
          src="/assets/campaigns/wholesale-desktop.webp"
          alt=""
          fill
          sizes="100vw"
          className="hidden lg:block object-cover object-right"
        />
        <Image
          src="/assets/campaigns/wholesale-mobile.webp"
          alt=""
          fill
          sizes="100vw"
          className="lg:hidden object-cover object-center"
        />
        <div className="wholesale__scrim" />
      </div>

      <div className="container wholesale__grid">
        <Reveal trigger="view" className="wholesale__lead">
          <p className="eyebrow">
            <span className="eyebrow__index">08</span>
            <span>Wholesale invitation</span>
          </p>
          <h2 className="display-2" id="wholesale-title">
            A quieter kind <em>of shelf.</em>
          </h2>
          <p className="wholesale__tag-note">
            Architectural studio atmosphere · Authentic packshots &amp; trade terms pending owner confirmation
          </p>
        </Reveal>

        <Reveal trigger="view" delay={0.1} className="wholesale__copy">
          <p>
            A considered range for stockists who value verified provenance as highly as shelf presentation. The
            wholesale conversation begins with confirmed product specifications — never inflated claims.
          </p>
          <ul className="wholesale__list">
            <li><span>Current product range</span><span>5 formulations (Face &amp; Hair)</span></li>
            <li><span>Minimum order</span><span>Marketplace-listed (100 pcs), unconfirmed</span></li>
            <li><span>Consumer pricing</span><span>Pending owner confirmation</span></li>
          </ul>
          <div className="wholesale__actions">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <button className="button button--campaign" type="button">
                  Open wholesale enquiry
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </DialogTrigger>
              <DialogContent
                title="Wholesale conversation"
                description="A demonstration concept dialog — not a live enquiry channel."
                footer={<Button variant="outline" onClick={() => setOpen(false)}>Return to Storefront</Button>}
              >
                <div className="space-y-4 text-sm leading-relaxed text-[#5E5661]">
                  <p>
                    In a live brand engagement, this panel would capture stockist details and forward a verified line
                    sheet request to an authorized Rupnagar Organics / Daisy Organic representative.
                  </p>
                  <p>
                    No message is submitted here. No wholesale agreement, stock inventory, or distribution capacity is
                    claimed by this unofficial demonstration.
                  </p>
                </div>
              </DialogContent>
            </Dialog>
            <Link className="button button--outline wholesale__secondary" href="/shop">
              Review the collection
            </Link>
          </div>
          <p className="wholesale__note">
            Demonstration dialog only. No commercial enquiry is sent and no customer information is collected.
          </p>
        </Reveal>
      </div>

      <Rosette className="wholesale__petal" />
    </section>
  );
}
