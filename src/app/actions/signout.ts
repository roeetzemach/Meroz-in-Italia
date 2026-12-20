'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

// A form post, so signing out works without JavaScript.
export async function signOutAction(fd: FormData) {
  const locale = fd.get('locale') === 'en' ? 'en' : 'he';
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch (e) {
    console.error('sign-out threw', e instanceof Error ? e.name : 'unknown');
  }
  redirect(`/${locale}`);
}
