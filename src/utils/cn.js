import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for merging Tailwind CSS classes safely
 * @param  {...any} inputs - class names or conditional class objects
 * @returns {string} - merged class names
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
