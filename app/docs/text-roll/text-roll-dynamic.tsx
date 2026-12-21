'use client';
import { TextRoll } from '@/components/core/text-roll';
import { useState } from 'react';

const steps = ['Generating', 'Downloading', 'Installing', 'Done'];

export function TextRollDynamic() {
  const [index, setIndex] = useState(0);

  return (
    <div className='flex flex-col items-center gap-6'>
      <TextRoll
        aria-live='polite'
        className='text-4xl text-black dark:text-white'
      >
        {steps[index]}
      </TextRoll>
      <div className='flex flex-wrap justify-center gap-2'>
        {steps.map((step, stepIndex) => (
          <button
            key={step}
            type='button'
            onClick={() => setIndex(stepIndex)}
            aria-pressed={index === stepIndex}
            className='rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 transition-colors hover:bg-zinc-100 aria-pressed:bg-zinc-950 aria-pressed:text-white dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:aria-pressed:bg-zinc-50 dark:aria-pressed:text-zinc-950'
          >
            {step}
          </button>
        ))}
      </div>
    </div>
  );
}
