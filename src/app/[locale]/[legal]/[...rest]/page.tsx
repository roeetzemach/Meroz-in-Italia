import { notFound } from 'next/navigation';

// Any deeper unknown path under a locale (/he/a/b) gets the translated 404.
export default function CatchAll() {
  notFound();
}
