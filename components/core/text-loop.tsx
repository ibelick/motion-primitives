'use client';
import { cn } from '@/lib/utils';
import {
  motion,
  AnimatePresence,
  Transition,
  Variants,
  AnimatePresenceProps,
  useReducedMotion,
} from 'motion/react';
import { useState, useEffect, useRef, Children, isValidElement } from 'react';

export type TextLoopProps = {
  children: React.ReactNode;
  className?: string;
  interval?: number;
  transition?: Transition;
  variants?: Variants;
  index?: number;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  trigger?: boolean;
  mode?: AnimatePresenceProps['mode'];
  'aria-live'?: 'off' | 'polite' | 'assertive';
};

function normalizeIndex(index: number, length: number) {
  if (length === 0 || !Number.isFinite(index)) return 0;
  return ((Math.trunc(index) % length) + length) % length;
}

export function TextLoop({
  children,
  className,
  interval = 2,
  transition = { duration: 0.3 },
  variants,
  index: controlledIndex,
  initialIndex = 0,
  onIndexChange,
  trigger = true,
  mode = 'popLayout',
  'aria-live': ariaLive = 'off',
}: TextLoopProps) {
  const shouldReduceMotion = useReducedMotion();
  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;
  const items = Children.toArray(children);
  const [internalIndex, setInternalIndex] = useState(initialIndex);
  const isControlled = controlledIndex !== undefined;
  const currentIndex = normalizeIndex(
    isControlled ? controlledIndex : internalIndex,
    items.length
  );
  const currentItem = items[currentIndex];
  const currentKey =
    typeof currentItem === 'string' || typeof currentItem === 'number'
      ? `${currentIndex}:${currentItem}`
      : isValidElement(currentItem)
        ? `${currentIndex}:${currentItem.key}`
        : currentIndex;

  useEffect(() => {
    if (!trigger || items.length <= 1 || interval <= 0) return;

    const timer = setInterval(() => {
      const next = (currentIndex + 1) % items.length;
      if (!isControlled) {
        setInternalIndex(next);
      }
      onIndexChangeRef.current?.(next);
    }, interval * 1000);

    return () => clearInterval(timer);
  }, [currentIndex, interval, isControlled, items.length, trigger]);

  const motionVariants: Variants = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: { y: 20, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: -20, opacity: 0 },
      };

  if (items.length === 0) return null;

  return (
    <div
      className={cn('relative inline-block whitespace-nowrap', className)}
      aria-live={ariaLive}
      aria-atomic={ariaLive === 'off' ? undefined : true}
    >
      <AnimatePresence mode={mode} initial={false}>
        <motion.div
          key={currentKey}
          initial='initial'
          animate='animate'
          exit='exit'
          transition={
            shouldReduceMotion ? { ...transition, duration: 0 } : transition
          }
          variants={variants || motionVariants}
        >
          {currentItem}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
