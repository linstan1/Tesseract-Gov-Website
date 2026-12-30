import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';

/** Shared layout for the rail studies: header, sections, tables and source lists. */

export const RAIL_REPO = 'https://github.com/fabio-rovai/gb-rail-circular-evidence';

export const railSchema = (slug: string, headline: string, description: string, keywords: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `https://gov.tesseract.academy/research/${slug}#article`,
  mainEntityOfPage: `https://gov.tesseract.academy/research/${slug}`,
  headline,
  description,
  keywords,
  datePublished: '2026-12-30',
  author: { '@id': 'https://gov.tesseract.academy/#organization' },
  publisher: { '@id': 'https://gov.tesseract.academy/#organization' },
});

export const StudyPage: React.FC<{ schema: object; title: string; lede: string; children: React.ReactNode }> = ({ schema, title, lede, children }) => (
  <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <Link to="/industries/rail" className="inline-flex items-center gap-2 text-sm text-gov-blue hover:text-gov-blue-dark">
      <ArrowLeft className="w-4 h-4" /> Back to rail
    </Link>
    <header className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-gov-blue">Rail, open research, December 2026</p>
      <h1 className="text-4xl font-extrabold text-gov-dark mb-6 tracking-tight leading-tight font-serif">{title}</h1>
      <p className="text-xl text-gov-secondary leading-relaxed">{lede}</p>
    </header>
    {children}
  </article>
);

export const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="space-y-4">
    <h2 className="text-2xl font-bold text-gov-dark font-serif">{title}</h2>
    {children}
  </section>
);

export const P: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-gov-dark leading-relaxed">{children}</p>
);

export const DataTable: React.FC<{ label: string; head: string[]; rows: React.ReactNode[][]; right?: number[] }> = ({ label, head, rows, right = [] }) => (
  <div tabIndex={0} role="region" aria-label={`${label}. Table, scrolls sideways on small screens`} className="overflow-x-auto border border-gov-border rounded-xl">
    <table className="w-full text-sm border-collapse">
      <caption className="sr-only">{label}</caption>
      <thead>
        <tr className="bg-gov-bg border-b border-gov-border">
          {head.map((h, j) => (
            <th key={h} scope="col" className={`${right.includes(j) ? 'text-right' : 'text-left'} px-4 py-3 font-semibold text-gov-dark`}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={`border-b border-gov-border/50 ${i % 2 === 0 ? 'bg-white' : 'bg-gov-bg/40'}`}>
            {r.map((c, j) => (
              <td key={j} className={`px-4 py-3 align-top ${right.includes(j) ? 'text-right tabular-nums' : ''} ${j === 0 ? 'font-medium text-gov-dark' : 'text-gov-secondary'}`}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Ext: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-gov-blue underline hover:text-gov-blue-dark">
    {children}
    <ExternalLink className="inline w-3 h-3 ml-1" aria-hidden="true" />
    <span className="sr-only"> (opens in new tab)</span>
  </a>
);

export const Sources: React.FC<{ items: { href: string; text: string }[] }> = ({ items }) => (
  <Section title="Sources">
    <ul className="list-disc pl-5 space-y-2 text-sm text-gov-secondary leading-relaxed">
      {items.map((s) => (
        <li key={s.href + s.text}><Ext href={s.href}>{s.text}</Ext></li>
      ))}
    </ul>
  </Section>
);
