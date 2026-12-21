'use client';
import { TextLoop } from '@/components/core/text-loop';
import { useState } from 'react';

const steps = [
  'Generating files...',
  'Downloading content...',
  'Installing...',
  'Done',
];

export function TextLoopControlled() {
  const [index, setIndex] = useState(0);

  return (
    <div className='flex flex-col items-start gap-4'>
      <TextLoop
        index={index}
        trigger={false}
        aria-live='polite'
        className='font-mono text-sm'
      >
        {steps.map((step) => (
          <span key={step}>{step}</span>
        ))}
      </TextLoop>
      <div className='flex flex-wrap gap-2'>
        {steps.map((step, stepIndex) => (
          <button
            key={step}
            type='button'
            onClick={() => setIndex(stepIndex)}
            aria-pressed={index === stepIndex}
            className='rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 transition-colors hover:bg-zinc-100 aria-pressed:bg-zinc-950 aria-pressed:text-white dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:aria-pressed:bg-zinc-50 dark:aria-pressed:text-zinc-950'
          >
            {step.replace('...', '')}
          </button>
        ))}
      </div>
    </div>
  );
}
