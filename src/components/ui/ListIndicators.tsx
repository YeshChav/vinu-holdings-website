import React from 'react';

/**
 * Standardized Numbered Box for Process Steps
 * Used for numbered procedures, process steps
 */
export function NumberedBox({ number }: { number: number }) {
  return (
    <div className="w-12 h-12 bg-brand-blue rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
      <span className="text-lg font-bold text-white">{number}</span>
    </div>
  );
}

/**
 * Standardized Letter Circle for Testimonials/Partners
 * Used for testimonials, partner indicators
 */
export function LetterCircle({ letter }: { letter: string }) {
  return (
    <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
      {letter}
    </div>
  );
}

/**
 * Standardized Phase Number for Major Phases
 * Used for expansion plans, major phases
 */
export function PhaseNumber({ number }: { number: number }) {
  return (
    <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
      {number}
    </div>
  );
}

/**
 * Standardized Small Blue Dot for Text Lists
 * Used for simple text lists (non-feature lists)
 */
export function BlueDot() {
  return (
    <div className="w-2 h-2 bg-brand-blue rounded-full mr-3 flex-shrink-0"></div>
  );
}

/**
 * Standardized Small Gold Dot for Investment Cards
 * Used for investment card bullet points
 */
export function GoldDot() {
  return (
    <div className="w-2 h-2 bg-brand-gold rounded-full mr-3 flex-shrink-0"></div>
  );
}
