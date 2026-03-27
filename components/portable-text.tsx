import React from 'react';
import { PortableText as PortableTextComponent, PortableTextReactComponents } from '@portabletext/react';
import { urlForImage } from '@/sanity/lib/image';

const components: Partial<PortableTextReactComponents> = {
  block: {
    normal: ({ children }) => <p className="text-body-lg text-text-secondary mb-6 leading-relaxed">{children}</p>,
    h1: ({ children }) => <h1 className="text-h1 font-sora text-white mt-12 mb-6">{children}</h1>,
    h2: ({ children }) => <h2 className="text-h2 font-sora text-white mt-10 mb-5">{children}</h2>,
    h3: ({ children }) => <h3 className="text-h3 font-sora text-white mt-8 mb-4">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-cyan pl-6 my-8 italic text-body-lg text-text-primary bg-surface/30 py-4 pr-4 rounded-r-lg">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-text-primary">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined;
      return (
        <a
          href={value?.href}
          target={target}
          rel={target === '_blank' ? 'noindex nofollow' : undefined}
          className="text-cyan hover:text-sappild transition-colors underline decoration-cyan/30 underline-offset-4"
        >
          {children}
        </a>
      );
    },
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-6 mb-6 space-y-2 text-body-lg text-text-secondary marker:text-cyan">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal pl-6 mb-6 space-y-2 text-body-lg text-text-secondary marker:text-cyan">{children}</ol>,
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) {
        return null;
      }
      return (
        <div className="my-10 rounded-xl overflow-hidden border border-border">
          <img
            alt={value.alt || ' '}
            loading="lazy"
            src={urlForImage(value)?.url() || ''}
            className="w-full h-auto"
          />
          {value.caption && (
            <div className="p-4 bg-surface-alt text-center text-caption text-text-secondary">
              {value.caption}
            </div>
          )}
        </div>
      );
    },
  },
};

export function PortableText({ value }: { value: any }) {
  if (!value) return null;
  return <PortableTextComponent value={value} components={components} />;
}
