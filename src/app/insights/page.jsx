import { PageNav } from '@/components/organisms/PageNav';
import { Footer } from '@/components/organisms/Footer';
import { InsightsArchiveView } from '@/components/organisms/InsightsArchiveView';
import { insightsData, slugify } from '@/config/insightsData';
import { SITE_URL, breadcrumbSchema, insightsItemListSchema, safeJsonLd } from '@/config/seo';

export const metadata = {
  title: 'Insights & Impact',
  description:
    'Highlights from GovernAI’s workshops, government capacity-building sessions, summits, and institutional AI governance engagements across India and beyond.',
  alternates: {
    canonical: '/insights/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/insights/`,
    title: 'Insights & Impact — GovernAI',
    description:
      'Highlights from GovernAI’s workshops, government capacity-building sessions, summits, and institutional AI governance engagements across India and beyond.',
    siteName: 'GovernAI',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights & Impact — GovernAI',
    description:
      'Highlights from GovernAI’s workshops, government capacity-building sessions, summits, and institutional AI governance engagements across India and beyond.',
  },
};

export default function InsightsPage() {
  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Insights', path: '/insights/' },
    ]),
    insightsItemListSchema(insightsData, slugify),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <PageNav />
      <main id="main-content" role="main">
        <InsightsArchiveView initialItems={insightsData} />
      </main>
      <Footer />
    </>
  );
}
