import { setRequestLocale } from 'next-intl/server';
import { createClient } from '@/lib/supabase/server';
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

type Props = { params: Promise<{ locale: string }> };

// Every section is a server component: the whole page text is in the first HTML
// response, nothing waits for JavaScript or a scroll to become visible.
export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Auth state read on the server so the header shows the right link on first paint.
  // If Supabase is unreachable the page still renders, as logged out.
  let isLoggedIn = false;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    isLoggedIn = Boolean(data.user);
  } catch {
    isLoggedIn = false;
  }

  const altLocale = locale === 'he' ? 'en' : 'he';

  return (
    <div id="top">
      <SiteHeader locale={locale} isLoggedIn={isLoggedIn} altLocaleHref={`/${altLocale}`} />
      <main id="main">
        <Hero />
        <WhyUs />
        <Services locale={locale} />
        <HowItWorks />
        <About />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
