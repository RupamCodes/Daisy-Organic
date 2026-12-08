'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;

export function DialogContent({ open, onOpenChange, title, description, children, footer }: DialogProps) {
  return (
    <DialogPrimitive.Portal>
      <AnimatePresence>
        {open && (
          <>
            <DialogPrimitive.Overlay
              className="fixed inset-0 z-dialog bg-overlay-backdrop data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
              onClick={() => onOpenChange(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, translate: ['-50%', '50%'] }}
              animate={{ opacity: 1, scale: 1, translate: ['-50%', '50%'] }}
              exit={{ opacity: 0, scale: 0.95, translate: ['-50%', '50%'] }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 z-dialog max-w-lg w-full max-h-[90vh] overflow-y-auto bg-porcelain rounded-none shadow-dialog mx-auto my-auto p-6 sm:p-8"
            >
              <button
                className="absolute top-4 right-4 text-editorial-ink hover:text-deep-orchid focus:outline-none focus:ring-2 focus:ring-deep-orchid rounded-sm p-1"
                onClick={() => onOpenChange(false)}
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>

              {title && (
                <div className="mb-4">
                  <h2 className="font-display font-light text-deep-orchid text-2xl sm:text-3xl">{title}</h2>
                  {description && <p className="text-secondary mt-2">{description}</p>}
                </div>
              )}

              {children && <div className="mb-6">{children}</div>}

              {footer && <div className="flex justify-end gap-3">{footer}</div>}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </DialogPrimitive.Portal>
  );
}