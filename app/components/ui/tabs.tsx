'use client';

import * as React from 'react';
import { Tabs as RadixTabs, TabsList, TabsTrigger, TabsContent } from '@radix-ui/react-tabs';
import { motion, AnimatePresence } from 'framer-motion';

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

  const handleValueChange = (newValue: string) => {
    setActiveTab(newValue);
    onValueChange?.(newValue);
  };

  return (
    <RadixTabs value={activeTab} onValueChange={handleValueChange} className="w-full">
      <TabsList className="flex w-full items justify-start gap-1 bg-editorial rounded-none p-1">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            className="flex-1 text-center px-3 py-2 text-sm font-ui font-medium text-secondary hover:text-editorial-ink data-[state=active]:bg-editorial-ink data-[state=active]:text-porcelain transition-colors"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <AnimatePresence initial={false}>
        {activeTab && (
          <TabsContent value={activeTab} key={activeTab} className="focus:outline-none">
            <motion.div
              key={`content-${activeTab}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {tabs.find((tab) => tab.id === activeTab)?.content || null}
            </motion.div>
          </TabsContent>
        )}
      </AnimatePresence>
    </RadixTabs>
  );
}