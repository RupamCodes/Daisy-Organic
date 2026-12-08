'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultValue?: string | string[];
}

export function Accordion({ items, allowMultiple = false, defaultValue }: AccordionProps) {
  return (
    <>
      {allowMultiple ? (
        <AccordionPrimitive.Root type="multiple" defaultValue={defaultValue as string[] | undefined} className="w-full">
          {items.map((item) => (
            <AccordionPrimitive.Item key={item.id} value={item.id} className="border-b border-border-subtle last:border-b-0">
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="flex items-center justify-between w-full p-4 text-left font-ui font-medium text-editorial-ink hover:text-deep-orchid hover:bg-sage-wash transition-colors">
                  <span>{item.title}</span>
                  <ChevronDown
                    className="h-5 w-5 text-secondary transition-transform duration-200"
                    data-state="closed"
                  />
                  <ChevronDown
                    className="absolute h-5 w-5 text-deep-orchid transition-transform duration-200 rotate-180"
                    data-state="open"
                  />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content asChild>
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="px-4 pb-4"
                >
                  {item.content}
                </motion.div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      ) : (
        <AccordionPrimitive.Root type="single" defaultValue={defaultValue as string | undefined} className="w-full">
          {items.map((item) => (
            <AccordionPrimitive.Item key={item.id} value={item.id} className="border-b border-border-subtle last:border-b-0">
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="flex items-center justify-between w-full p-4 text-left font-ui font-medium text-editorial-ink hover:text-deep-orchid hover:bg-sage-wash transition-colors">
                  <span>{item.title}</span>
                  <ChevronDown
                    className="h-5 w-5 text-secondary transition-transform duration-200"
                    data-state="closed"
                  />
                  <ChevronDown
                    className="absolute h-5 w-5 text-deep-orchid transition-transform duration-200 rotate-180"
                    data-state="open"
                  />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content asChild>
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="px-4 pb-4"
                >
                  {item.content}
                </motion.div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      )}
    </>
  );
}