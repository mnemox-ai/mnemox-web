import type { Metadata } from 'next';
import { PortfolioHub } from '@/components/portfolio/PortfolioHub';

export const metadata: Metadata = {
  title: 'Portfolio — Trading Systems and Finance Products | Mnemox AI',
  description:
    'Explore Accounting Hub, an enterprise operations prototype, and Mnemox AI systems including TradeMemory Protocol (1,514 tests), NexusOS AI War Room, and NG_Gold multi-strategy EA. Open source tools, with the validation limits documented in each repo.',
  openGraph: {
    title: 'Portfolio — Mnemox AI',
    description:
      'Explore Accounting Hub and Mnemox AI’s trading tools. See product demos, case studies and validation limits.',
    url: 'https://www.mnemox.ai/portfolio',
    images: [{ url: '/assets/og-home.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio — Mnemox AI',
    description:
      'Explore Accounting Hub and Mnemox AI’s trading tools. See product demos, case studies and validation limits.',
    images: ['/assets/og-home.png'],
  },
  alternates: { canonical: 'https://www.mnemox.ai/portfolio' },
  other: {
    'application-ld+json': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Mnemox AI Portfolio',
      description:
        'Trading and enterprise software from Mnemox AI, including Accounting Hub, TradeMemory Protocol, NexusOS and NG_Gold.',
      url: 'https://www.mnemox.ai/portfolio',
      author: {
        '@type': 'Organization',
        name: 'Mnemox AI',
        url: 'https://www.mnemox.ai',
      },
    }),
  },
};

export default function PortfolioPage() {
  return <PortfolioHub />;
}
