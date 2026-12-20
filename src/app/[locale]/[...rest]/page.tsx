import { notFound } from 'next/navigation';
import { notFoundMetadata } from '@/lib/not-found-meta';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return notFoundMetadata((await params).locale);
}

// Any unknown path under a locale (/he/x, /he/a/b) gets the translated 404,
// with its title in the server HTML.
export default function CatchAll() {
  notFound();
}
