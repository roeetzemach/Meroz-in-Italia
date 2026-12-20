import { notFound } from 'next/navigation';
import { notFoundMetadata } from '@/lib/not-found-meta';

type Props = { params: Promise<{ locale: string }> };

// Known gap (M1 review, finding 10): Next 16 sends the 404 page as an error
// shell that the browser fills in with JavaScript. Status 404 and noindex are
// correct without JavaScript; the text is not.

export async function generateMetadata({ params }: Props) {
  return notFoundMetadata((await params).locale);
}

// Any unknown path under a locale (/he/x, /he/a/b) gets the translated 404,
// with its title in the server HTML.
export default function CatchAll() {
  notFound();
}
