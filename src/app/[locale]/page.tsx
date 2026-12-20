import { setRequestLocale } from 'next-intl/server';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Hero from '@/components/home/Hero';
import WhyUs from '@/components/home/WhyUs';
import Services from '@/components/home/Services';
import HowItWorks from '@/components/home/HowItWorks';
import About from '@/components/home/About';
import Reviews from '@/components/home/Reviews';
import Faq from '@/components/home/Faq';
import Contact from '@/components/home/Contact';
import { homeJsonLd, jsonLdString } from '@/lib/jsonld';
import type { Metadata } from 'next';
import { seoMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return seoMetadata(locale, 'home', { path: '' });
}

// Every section is a server component: the whole page text is in the first HTML
// response, nothing waits for JavaScript or a scroll to become visible.
export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = await homeJsonLd(locale);

  const altLocale = locale === 'he' ? 'en' : 'he';

  return (
    <div id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <SiteHeader locale={locale} altLocaleHref={`/${altLocale}`} />
      <main id="main">
        <Hero />
        <WhyUs />
        <Services locale={locale} />
        <HowItWorks />
        <About />
        <Reviews locale={locale} />
        <Faq />
        <Contact locale={locale} />
      </main>
      <SiteFooter locale={locale} />
      <WhatsAppFloat />
    </div>
  );
}
