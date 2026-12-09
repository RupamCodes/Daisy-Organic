'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Reveal } from '@/components/animation/reveal';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Rosette } from '@/components/ui/rosette';

export function WholesaleSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="section wholesale" id="wholesale" aria-labelledby="wholesale-title">
      <div className="wholesale__campaign" aria-hidden="true">
        <Image src="/assets/campaigns/wholesale-desktop.svg" alt="" fill sizes="100vw" className="hidden object-cover lg:block" />
        <Image src="/assets/campaigns/wholesale-mobile.svg" alt="" fill sizes="100vw" className="object-cover lg:hidden" />
      </div>
      <div className="container wholesale__grid">
        <Reveal trigger="view">
          <p className="eyebrow"><span className="eyebrow__index">06</span> Wholesale</p>
          <h2 className="display-2" id="wholesale-title">A quieter kind <em>of shelf.</em></h2>
        </Reveal>
        <Reveal trigger="view" delay={0.1} className="wholesale__copy">
          <p>
            A considered range for stockists who care about provenance as much as presentation. The wholesale
            conversation begins with confirmed product information, not a catalogue of claims.
          </p>
          <ul className="wholesale__list">
            <li><span>Current line</span><span>5 researched studies</span></li>
            <li><span>Minimum order</span><span>Marketplace-listed, not confirmed</span></li>
            <li><span>Consumer pricing</span><span>Pending owner confirmation</span></li>
          </ul>
          <div className="wholesale__actions">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <button className="button button--campaign" type="button">Open a wholesale conversation</button>
              </DialogTrigger>
              <DialogContent
                title="Wholesale conversation"
                description="A concept dialog, not a live enquiry form."
                footer={<Button variant="outline" onClick={() => setOpen(false)}>Return to the study</Button>}
              >
                <div className="space-y-4 text-sm leading-relaxed text-secondary">
                  <p>In a production engagement, this panel would collect a verified stockist brief and request a current line sheet from an authorized brand representative.</p>
                  <p>No message has been sent. No wholesale capability, distribution network or commercial term is claimed by this demonstration.</p>
                </div>
              </DialogContent>
            </Dialog>
            <Link className="button button--outline" href="/shop">Review the collection</Link>
          </div>
          <p className="wholesale__note">The conversation button opens a concept dialog. No message is sent and no distribution capability is claimed.</p>
        </Reveal>
      </div>
      <Rosette className="wholesale__petal" />
    </section>
  );
}
