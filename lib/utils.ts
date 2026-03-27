import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines class names with Tailwind CSS conflict resolution.
 * Uses clsx for conditional classes and tailwind-merge to resolve conflicts.
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-sapphire', className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Formats a date string into a locale-aware human-readable format.
 * Defaults to English (US) formatting.
 *
 * @param date - ISO date string or Date object
 * @param locale - BCP 47 locale string (default: 'en-US')
 * @returns Formatted date string (e.g., "March 15, 2025" or "15 marca 2025")
 *
 * @example
 * formatDate('2025-03-15')           // "March 15, 2025"
 * formatDate('2025-03-15', 'pl')     // "15 marca 2025"
 */
export function formatDate(
  date: string | Date,
  locale: string = 'en-US'
): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Calculates estimated reading time from text content.
 * Based on an average reading speed of 200 words per minute.
 *
 * @param text - The text content to calculate reading time for
 * @returns Estimated reading time in minutes (minimum 1)
 *
 * @example
 * readingTime('A short article...')  // 1
 * readingTime(longArticle)           // 5
 */
export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Converts a string into a URL-safe slug.
 * Handles unicode characters, removes special characters,
 * and normalizes whitespace to hyphens.
 *
 * @param text - The string to slugify
 * @returns URL-safe lowercase slug
 *
 * @example
 * slugify('Hello World!')           // "hello-world"
 * slugify('My Blog Post — 2025')    // "my-blog-post-2025"
 */
export function slugify(text: string): string {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')    // Remove non-alphanumeric
    .replace(/[\s_]+/g, '-')          // Spaces/underscores → hyphens
    .replace(/-+/g, '-')              // Collapse multiple hyphens
    .replace(/^-|-$/g, '');           // Trim leading/trailing hyphens
}

/**
 * Truncates text to a maximum length, appending an ellipsis if truncated.
 * Respects word boundaries.
 *
 * @param text - Text to truncate
 * @param maxLength - Maximum character length (default: 155 for meta descriptions)
 * @returns Truncated string
 */
export function truncate(text: string, maxLength: number = 155): string {
  if (text.length <= maxLength) return text;

  const truncated = text.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');

  return (lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated) + '…';
}

/**
 * Generates a full URL from a relative path.
 * Uses the NEXT_PUBLIC_APP_URL environment variable.
 *
 * @param path - Relative path (e.g., '/blog/my-post')
 * @returns Absolute URL string
 */
export function absoluteUrl(path: string): string {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || 'https://naitez.com';
  return `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
}
