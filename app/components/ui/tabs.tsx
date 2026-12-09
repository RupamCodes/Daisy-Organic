'use client';

import * as React from 'react';
import { Tabs as RadixTabs, TabsList, TabsTrigger, TabsContent } from '@radix-ui/react-tabs';
import { motion } from 'framer-motion';

interface TabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  tabs: Array<{
    id: string;
    label: string;
    content: React.ReactNode;
  }>;
}

export function Tabs({ tabs, defaultValue, value, onValueChange }: TabsProps) {
  const [activeTab, setActiveTab] = React.useState(value || defaultValue || tabs[0]?.id);
  const uid = React.useId();

  const handleValueChange = (newValue: string) => {
    setActiveTab(newValue);
    onValueChange?.(newValue);
  };

  return (
    <RadixTabs value={activeTab} onValueChange={handleValueChange} className="w-full">
      <TabsList className="grid w-full grid-cols-3 border border-[rgba(36,33,38,0.16)] bg-[#F1EAE1] p-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="relative z-10 px-3 py-2.5 text-center font-ui text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#5E5661] transition-colors hover:text-[#242126] data-[state=active]:text-[#FAF8F4]"
            >
              {isActive && (
                <motion.span
                  layoutId={`pdp-tab-pill-${uid}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  className="absolute inset-0 -z-10 bg-[#59376B]"
                />
              )}
              {tab.label}
            </TabsTrigger>
          );
        })}
      </TabsList>

      {tabs.map((tab) => (
        <TabsContent
          key={tab.id}
          value={tab.id}
          className="pt-4 focus:outline-none"
        >
          <motion.div
            initial={{ opacity: 1, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab.content}
          </motion.div>
        </TabsContent>
      ))}
    </RadixTabs>
  );
}
