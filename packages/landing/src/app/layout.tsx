import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('open-base-theme');if(!t){t='open-base-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/open.base';
const LOGO =
  process.env.NODE_ENV === 'production' ? '/open.base/logo.svg' : '/logo.svg';
const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Versus', href: '/#compare' },
  { label: 'Quickstart', href: '/#quickstart' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Downloads', href: '/downloads/' },
];

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/open.base/'),
  title: {
    default: 'OpenBase — Back-end as a Service',
    template: '%s — OpenBase',
  },
  description:
    'Auth, a schema-less database, file storage, realtime, webhooks, cron, secrets, pub/sub and an admin dashboard — in one Rust binary on a single SQLite file. Inspired by PocketBase and Supabase.',
  keywords: [
    'Back-end as a Service',
    'BaaS',
    'PocketBase alternative',
    'Supabase alternative',
    'SQLite',
    'Rust',
    'authentication',
    'file storage',
    'realtime',
    'webhooks',
    'cron jobs',
    'MCP server',
  ],
  authors: [
    { name: 'hieudoan', url: 'https://github.com/hieudoanm/open.base' },
  ],
  category: 'software',
  openGraph: {
    siteName: 'OpenBase',
    type: 'website',
    title: 'OpenBase — Back-end as a Service',
    description:
      'Auth, database, files, realtime, webhooks, cron, secrets and an MCP server — one Rust binary, one SQLite file.',
    url: 'https://hieudoanm.github.io/open.base/',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'OpenBase',
      url: 'https://hieudoanm.github.io/open.base/',
      description:
        'Auth, a schema-less database, file storage, realtime, webhooks, cron, secrets, pub/sub and an admin dashboard — in one Rust binary on a single SQLite file. Inspired by PocketBase and Supabase.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'OpenBase',
      applicationCategory: 'DeveloperApplication',
      description:
        'Auth, a schema-less database, file storage, realtime, webhooks, cron, secrets, pub/sub and an admin dashboard — in one Rust binary on a single SQLite file. Inspired by PocketBase and Supabase.',
      url: 'https://hieudoanm.github.io/open.base/',
      codeRepository: 'https://github.com/hieudoanm/open.base',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => (
  <html
    lang="en"
    data-theme="open-base-light"
    suppressHydrationWarning
    className={`scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
    <body className="bg-base-100 text-base-content m-0 leading-relaxed">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar
        name="OpenBase"
        logoSrc={LOGO}
        links={NAV_LINKS}
        githubUrl={GITHUB}
      />
      {children}
      <Footer
        name="open.base"
        tagline="Back-end as a Service · Rust · SQLite · MIT"
        githubUrl={GITHUB}
      />
      
    </body>
  </html>
);

export default RootLayout;
