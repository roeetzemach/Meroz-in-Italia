-- Baseline of the live schema as it was before the first repo migration.
-- Reconstructed 2026-12-21 from the database catalog (no pg_dump available),
-- project tgeifsoklwgphfmjhqdu (eu-west-1). Recorded as applied: do not run it
-- against production. It exists so the repo holds the whole schema.
-- Table and column grants are Supabase defaults (all to anon, authenticated),
-- except where later migrations change them.

create extension if not exists moddatetime with schema extensions;

create table if not exists public.documents (
  id uuid not null default gen_random_uuid(),
  lead_id uuid not null,
  file_name text not null,
  storage_path text not null,
  document_type text not null,
  sent_at timestamp with time zone,
  sent_via text,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.email_logs (
  id uuid not null default gen_random_uuid(),
  lead_id uuid,
  email_type text not null,
  recipient_email text not null,
  resend_id text,
  status text default 'sent'::text,
  sent_at timestamp with time zone not null default now()
);

create table if not exists public.leads (
  id uuid not null default gen_random_uuid(),
  profile_id uuid not null,
  status text not null default 'lead'::text,
  source text default 'website'::text,
  notes text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table if not exists public.meeting_transcripts (
  id uuid not null default gen_random_uuid(),
  meeting_id uuid not null,
  raw_transcript text,
  summary text,
  action_items text,
  transcript_source text,
  external_id text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table if not exists public.meetings (
  id uuid not null default gen_random_uuid(),
  profile_id uuid not null,
  lead_id uuid not null,
  cal_booking_id text,
  meeting_type text not null,
  scheduled_at timestamp with time zone,
  status text not null default 'scheduled'::text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table if not exists public.messages (
  id uuid not null default gen_random_uuid(),
  lead_id uuid not null,
  sender_id uuid not null,
  sender_role text not null,
  content text not null,
  is_read boolean not null default false,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.notifications (
  id uuid not null default gen_random_uuid(),
  lead_id uuid,
  type text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.partners (
  id uuid not null default gen_random_uuid(),
  name text not null,
  type text not null,
  region text,
  address text,
  website text,
  contact_name text,
  contact_email text,
  contact_phone text,
  default_commission_rate numeric(5,2),
  notes text,
  is_active boolean not null default true,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table if not exists public.payments (
  id uuid not null default gen_random_uuid(),
  lead_id uuid not null,
  payment_type text not null,
  payment_method text not null,
  amount_ils numeric(10,2) not null,
  transaction_reference text,
  status text not null default 'pending'::text,
  verified_manually boolean not null default false,
  verified_at timestamp with time zone,
  paid_at timestamp with time zone,
  invoice_id text,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.profiles (
  id uuid not null,
  full_name text,
  phone text,
  preferred_language text not null default 'he'::text,
  role text not null default 'client'::text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table if not exists public.questionnaire_responses (
  id uuid not null default gen_random_uuid(),
  lead_id uuid not null,
  responses jsonb not null default '{}'::jsonb,
  submitted_at timestamp with time zone not null default now()
);

create table if not exists public.reviews (
  id uuid not null default gen_random_uuid(),
  profile_id uuid,
  client_name text not null,
  content_he text,
  content_en text,
  rating integer,
  trip_date text,
  is_approved boolean not null default false,
  source text default 'website'::text,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.trip_plan_items (
  id uuid not null default gen_random_uuid(),
  trip_plan_id uuid not null,
  partner_id uuid,
  day_number integer,
  item_date date,
  item_type text not null,
  custom_name text,
  notes text,
  price_ils numeric(10,2),
  commission_ils numeric(10,2),
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table if not exists public.trip_plans (
  id uuid not null default gen_random_uuid(),
  lead_id uuid not null,
  status text not null default 'draft'::text,
  notes text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

alter table documents add constraint documents_document_type_check CHECK ((document_type = ANY (ARRAY['info_package'::text, 'trip_plan'::text, 'booking_confirmation'::text, 'other'::text])));

alter table documents add constraint documents_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE;

alter table documents add constraint documents_pkey PRIMARY KEY (id);

alter table documents add constraint documents_sent_via_check CHECK ((sent_via = ANY (ARRAY['email'::text, 'whatsapp'::text, 'both'::text])));

alter table email_logs add constraint email_logs_email_type_check CHECK ((email_type = ANY (ARRAY['welcome'::text, 'questionnaire_reminder'::text, 'meeting_reminder'::text, 'info_package'::text, 'trip_plan'::text, 'payment_reminder'::text, 'payment_confirmation'::text, 'review_request'::text, 'other'::text])));

alter table email_logs add constraint email_logs_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE;

alter table email_logs add constraint email_logs_pkey PRIMARY KEY (id);

alter table email_logs add constraint email_logs_status_check CHECK ((status = ANY (ARRAY['sent'::text, 'delivered'::text, 'failed'::text])));

alter table leads add constraint leads_pkey PRIMARY KEY (id);

alter table leads add constraint leads_profile_id_fkey FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE;

alter table leads add constraint leads_profile_id_key UNIQUE (profile_id);

alter table leads add constraint leads_source_check CHECK ((source = ANY (ARRAY['facebook'::text, 'instagram'::text, 'website'::text, 'referral'::text, 'other'::text])));

alter table leads add constraint leads_status_check CHECK ((status = ANY (ARRAY['lead'::text, 'discovery_call_scheduled'::text, 'advance_paid'::text, 'questionnaire_filled'::text, 'first_meeting_scheduled'::text, 'trip_planned'::text, 'plan_approved'::text, 'bookings_made'::text, 'fully_paid'::text, 'trip_complete'::text, 'review_received'::text])));

alter table meeting_transcripts add constraint meeting_transcripts_meeting_id_fkey FOREIGN KEY (meeting_id) REFERENCES meetings(id) ON DELETE CASCADE;

alter table meeting_transcripts add constraint meeting_transcripts_pkey PRIMARY KEY (id);

alter table meetings add constraint meetings_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE;

alter table meetings add constraint meetings_meeting_type_check CHECK ((meeting_type = ANY (ARRAY['discovery_call'::text, 'video_meeting'::text])));

alter table meetings add constraint meetings_pkey PRIMARY KEY (id);

alter table meetings add constraint meetings_profile_id_fkey FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE;

alter table meetings add constraint meetings_status_check CHECK ((status = ANY (ARRAY['scheduled'::text, 'completed'::text, 'cancelled'::text])));

alter table messages add constraint messages_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE;

alter table messages add constraint messages_pkey PRIMARY KEY (id);

alter table messages add constraint messages_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES profiles(id) ON DELETE CASCADE;

alter table messages add constraint messages_sender_role_check CHECK ((sender_role = ANY (ARRAY['client'::text, 'admin'::text])));

alter table notifications add constraint notifications_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE;

alter table notifications add constraint notifications_pkey PRIMARY KEY (id);

alter table notifications add constraint notifications_type_check CHECK ((type = ANY (ARRAY['new_registration'::text, 'payment_received'::text, 'questionnaire_completed'::text, 'meeting_scheduled'::text, 'message_received'::text, 'trip_plan_approved'::text, 'review_submitted'::text])));

alter table partners add constraint partners_pkey PRIMARY KEY (id);

alter table partners add constraint partners_type_check CHECK ((type = ANY (ARRAY['hotel'::text, 'villa'::text, 'restaurant'::text, 'winery'::text, 'food_workshop'::text, 'bike_tour'::text, 'activity'::text, 'other'::text])));

alter table payments add constraint payments_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE;

alter table payments add constraint payments_payment_method_check CHECK ((payment_method = ANY (ARRAY['card'::text, 'bit'::text, 'bank_transfer'::text])));

alter table payments add constraint payments_payment_type_check CHECK ((payment_type = ANY (ARRAY['advance'::text, 'final'::text])));

alter table payments add constraint payments_pkey PRIMARY KEY (id);

alter table payments add constraint payments_status_check CHECK ((status = ANY (ARRAY['pending'::text, 'completed'::text, 'failed'::text, 'refunded'::text])));

alter table profiles add constraint profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;

alter table profiles add constraint profiles_pkey PRIMARY KEY (id);

alter table profiles add constraint profiles_preferred_language_check CHECK ((preferred_language = ANY (ARRAY['he'::text, 'en'::text])));

alter table profiles add constraint profiles_role_check CHECK ((role = ANY (ARRAY['client'::text, 'admin'::text])));

alter table questionnaire_responses add constraint questionnaire_responses_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE;

alter table questionnaire_responses add constraint questionnaire_responses_lead_id_key UNIQUE (lead_id);

alter table questionnaire_responses add constraint questionnaire_responses_pkey PRIMARY KEY (id);

alter table reviews add constraint reviews_pkey PRIMARY KEY (id);

alter table reviews add constraint reviews_profile_id_fkey FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE SET NULL;

alter table reviews add constraint reviews_rating_check CHECK (((rating >= 1) AND (rating <= 5)));

alter table reviews add constraint reviews_source_check CHECK ((source = ANY (ARRAY['website'::text, 'google'::text, 'facebook'::text])));

alter table trip_plan_items add constraint trip_plan_items_item_type_check CHECK ((item_type = ANY (ARRAY['accommodation'::text, 'activity'::text, 'restaurant'::text, 'transport'::text, 'other'::text])));

alter table trip_plan_items add constraint trip_plan_items_partner_id_fkey FOREIGN KEY (partner_id) REFERENCES partners(id) ON DELETE SET NULL;

alter table trip_plan_items add constraint trip_plan_items_pkey PRIMARY KEY (id);

alter table trip_plan_items add constraint trip_plan_items_trip_plan_id_fkey FOREIGN KEY (trip_plan_id) REFERENCES trip_plans(id) ON DELETE CASCADE;

alter table trip_plans add constraint trip_plans_lead_id_fkey FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE;

alter table trip_plans add constraint trip_plans_pkey PRIMARY KEY (id);

alter table trip_plans add constraint trip_plans_status_check CHECK ((status = ANY (ARRAY['draft'::text, 'sent_to_client'::text, 'approved'::text, 'archived'::text])));

alter table public.documents enable row level security;

alter table public.email_logs enable row level security;

alter table public.leads enable row level security;

alter table public.meeting_transcripts enable row level security;

alter table public.meetings enable row level security;

alter table public.messages enable row level security;

alter table public.notifications enable row level security;

alter table public.partners enable row level security;

alter table public.payments enable row level security;

alter table public.profiles enable row level security;

alter table public.questionnaire_responses enable row level security;

alter table public.reviews enable row level security;

alter table public.trip_plan_items enable row level security;

alter table public.trip_plans enable row level security;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  insert into public.profiles (id, full_name, preferred_language, role)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      ''
    ),
    'he',
    'client'
  );

  insert into public.leads (profile_id, status, source)
  values (new.id, 'lead', 'website');

  return new;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.is_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
AS $function$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
    and role = 'admin'
  )
$function$
;

CREATE OR REPLACE FUNCTION public.rls_auto_enable()
 RETURNS event_trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$
DECLARE
  cmd record;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        EXECUTE format('alter table if exists %s enable row level security', cmd.object_identity);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$function$
;

create policy "documents: admins insert" on public.documents as permissive for insert to public with check (is_admin());

create policy "documents: admins update" on public.documents as permissive for update to public using (is_admin());

create policy "documents: users view own, admins view all" on public.documents as permissive for select to public using (((lead_id IN ( SELECT leads.id
   FROM leads
  WHERE (leads.profile_id = auth.uid()))) OR is_admin()));

create policy "email_logs: admins only insert" on public.email_logs as permissive for insert to public with check (is_admin());

create policy "email_logs: admins only select" on public.email_logs as permissive for select to public using (is_admin());

create policy "leads: admins insert" on public.leads as permissive for insert to public with check (is_admin());

create policy "leads: admins update" on public.leads as permissive for update to public using (is_admin());

create policy "leads: users view own, admins view all" on public.leads as permissive for select to public using (((profile_id = auth.uid()) OR is_admin()));

create policy "transcripts: admins only insert" on public.meeting_transcripts as permissive for insert to public with check (is_admin());

create policy "transcripts: admins only select" on public.meeting_transcripts as permissive for select to public using (is_admin());

create policy "transcripts: admins only update" on public.meeting_transcripts as permissive for update to public using (is_admin());

create policy "meetings: admins insert" on public.meetings as permissive for insert to public with check (is_admin());

create policy "meetings: admins update" on public.meetings as permissive for update to public using (is_admin());

create policy "meetings: users view own, admins view all" on public.meetings as permissive for select to public using (((profile_id = auth.uid()) OR is_admin()));

create policy "messages: users send in own conversation, admins send anywhere" on public.messages as permissive for insert to public with check (((sender_id = auth.uid()) AND ((lead_id IN ( SELECT leads.id
   FROM leads
  WHERE (leads.profile_id = auth.uid()))) OR is_admin())));

create policy "messages: users view own conversation, admins view all" on public.messages as permissive for select to public using (((lead_id IN ( SELECT leads.id
   FROM leads
  WHERE (leads.profile_id = auth.uid()))) OR is_admin()));

create policy "notifications: admins only insert" on public.notifications as permissive for insert to public with check (is_admin());

create policy "notifications: admins only select" on public.notifications as permissive for select to public using (is_admin());

create policy "notifications: admins only update" on public.notifications as permissive for update to public using (is_admin());

create policy "partners: admins only insert" on public.partners as permissive for insert to public with check (is_admin());

create policy "partners: admins only select" on public.partners as permissive for select to public using (is_admin());

create policy "partners: admins only update" on public.partners as permissive for update to public using (is_admin());

create policy "payments: admins insert" on public.payments as permissive for insert to public with check (is_admin());

create policy "payments: admins update" on public.payments as permissive for update to public using (is_admin());

create policy "payments: users view own, admins view all" on public.payments as permissive for select to public using (((lead_id IN ( SELECT leads.id
   FROM leads
  WHERE (leads.profile_id = auth.uid()))) OR is_admin()));

create policy "profiles: users update own, admins update all" on public.profiles as permissive for update to public using (((auth.uid() = id) OR is_admin()));

create policy "profiles: users view own, admins view all" on public.profiles as permissive for select to public using (((auth.uid() = id) OR is_admin()));

create policy "questionnaire: users insert own" on public.questionnaire_responses as permissive for insert to public with check ((lead_id IN ( SELECT leads.id
   FROM leads
  WHERE (leads.profile_id = auth.uid()))));

create policy "questionnaire: users update own" on public.questionnaire_responses as permissive for update to public using ((lead_id IN ( SELECT leads.id
   FROM leads
  WHERE (leads.profile_id = auth.uid()))));

create policy "questionnaire: users view own, admins view all" on public.questionnaire_responses as permissive for select to public using (((lead_id IN ( SELECT leads.id
   FROM leads
  WHERE (leads.profile_id = auth.uid()))) OR is_admin()));

create policy "reviews: admins delete" on public.reviews as permissive for delete to public using (is_admin());

create policy "reviews: admins update" on public.reviews as permissive for update to public using (is_admin());

create policy "reviews: authenticated users insert" on public.reviews as permissive for insert to public with check ((auth.uid() IS NOT NULL));

create policy "reviews: public view approved" on public.reviews as permissive for select to public using (((is_approved = true) OR is_admin()));

create policy "trip_plan_items: admins insert" on public.trip_plan_items as permissive for insert to public with check (is_admin());

create policy "trip_plan_items: admins update" on public.trip_plan_items as permissive for update to public using (is_admin());

create policy "trip_plan_items: users view own when sent, admins view all" on public.trip_plan_items as permissive for select to public using (((trip_plan_id IN ( SELECT tp.id
   FROM (trip_plans tp
     JOIN leads l ON ((tp.lead_id = l.id)))
  WHERE ((l.profile_id = auth.uid()) AND (tp.status = ANY (ARRAY['sent_to_client'::text, 'approved'::text]))))) OR is_admin()));

create policy "trip_plans: admins insert" on public.trip_plans as permissive for insert to public with check (is_admin());

create policy "trip_plans: admins update" on public.trip_plans as permissive for update to public using (is_admin());

create policy "trip_plans: users view own when sent, admins view all" on public.trip_plans as permissive for select to public using ((((lead_id IN ( SELECT leads.id
   FROM leads
  WHERE (leads.profile_id = auth.uid()))) AND (status = ANY (ARRAY['sent_to_client'::text, 'approved'::text]))) OR is_admin()));

CREATE TRIGGER handle_leads_updated_at BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');

CREATE TRIGGER handle_meetings_updated_at BEFORE UPDATE ON public.meetings FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');

CREATE TRIGGER handle_partners_updated_at BEFORE UPDATE ON public.partners FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');

CREATE TRIGGER handle_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');

CREATE TRIGGER handle_transcripts_updated_at BEFORE UPDATE ON public.meeting_transcripts FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');

CREATE TRIGGER handle_trip_plan_items_updated_at BEFORE UPDATE ON public.trip_plan_items FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');

CREATE TRIGGER handle_trip_plans_updated_at BEFORE UPDATE ON public.trip_plans FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- event trigger ensure_rls on ddl_command_end executes rls_auto_enable (not recreated here)

-- event trigger issue_graphql_placeholder on sql_drop executes set_graphql_placeholder (not recreated here)

-- event trigger issue_pg_cron_access on ddl_command_end executes grant_pg_cron_access (not recreated here)

-- event trigger issue_pg_graphql_access on ddl_command_end executes grant_pg_graphql_access (not recreated here)

-- event trigger issue_pg_net_access on ddl_command_end executes grant_pg_net_access (not recreated here)

-- event trigger pgrst_ddl_watch on ddl_command_end executes pgrst_ddl_watch (not recreated here)

-- event trigger pgrst_drop_watch on sql_drop executes pgrst_drop_watch (not recreated here)
