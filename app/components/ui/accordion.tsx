'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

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
  const renderItems = () =>
    items.map((item) => (
      <AccordionPrimitive.Item
        key={item.id}
        value={item.id}
        className="border-b border-[rgba(36,33,38,0.16)] first:border-t"
      >
        <AccordionPrimitive.Header className="m-0">
          <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-4 bg-transparent px-1 py-4 text-left font-display text-[1.4rem] font-normal leading-tight text-[#242126] transition-colors hover:text-[#59376B]">
            <span>{item.title}</span>
            <ChevronDown
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0 text-[#59376B] transition-transform duration-300 ease-out group-data-[state=open]:rotate-180"
            />
          </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
        <AccordionPrimitive.Content className="overflow-hidden px-1 pb-4 pt-0.5 text-sm leading-relaxed text-[#5E5661]">
          {item.content}
        </AccordionPrimitive.Content>
      </AccordionPrimitive.Item>
    ));

  if (allowMultiple) {
    return (
      <AccordionPrimitive.Root
        type="multiple"
        defaultValue={defaultValue as string[] | undefined}
        className="w-full"
      >
        {renderItems()}
      </AccordionPrimitive.Root>
    );
  }

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue as string | undefined}
      className="w-full"
    >
      {renderItems()}
    </AccordionPrimitive.Root>
  );
}
