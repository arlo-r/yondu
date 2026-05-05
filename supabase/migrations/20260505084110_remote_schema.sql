create extension if not exists "pg_cron" with schema "pg_catalog";

drop extension if exists "pg_net";

create extension if not exists "pg_net" with schema "public";

create type "public"."JobStatus" as enum ('APPLIED', 'INTERVIEWING', 'OFFERED', 'REJECTED', 'GHOSTED');

create type "public"."RemoteType" as enum ('REMOTE', 'HYBRID', 'ONSITE');


  create table "public"."job" (
    "id" uuid not null default gen_random_uuid(),
    "title" text not null,
    "company_name" text not null,
    "location" text not null,
    "remote_type" text not null default 'onsite'::text,
    "platform" text,
    "status" text not null default 'applied'::text,
    "applied_at" timestamp with time zone not null default now(),
    "updated_at" timestamp with time zone not null default now(),
    "interview_date" timestamp with time zone,
    "rejection_date" timestamp with time zone,
    "salary_range" text,
    "notes" text,
    "user_id" uuid not null default auth.uid(),
    "resume_id" uuid default gen_random_uuid(),
    "job_description" text,
    "analysis" jsonb,
    "created_at" timestamp with time zone default now()
      );


alter table "public"."job" enable row level security;


  create table "public"."resume" (
    "id" uuid not null default gen_random_uuid(),
    "name" text not null,
    "file_name" text,
    "analysis" jsonb,
    "created_at" timestamp with time zone not null default now(),
    "user_id" uuid not null default auth.uid(),
    "updated_at" timestamp with time zone not null default now()
      );


alter table "public"."resume" enable row level security;


  create table "public"."user" (
    "id" uuid not null default gen_random_uuid(),
    "email" text not null,
    "created_at" timestamp with time zone not null
      );


alter table "public"."user" enable row level security;

CREATE UNIQUE INDEX "Job_pkey" ON public.job USING btree (id);

CREATE UNIQUE INDEX "Resume_pkey" ON public.resume USING btree (id);

CREATE UNIQUE INDEX "User_email_key" ON public."user" USING btree (email);

CREATE UNIQUE INDEX "User_pkey" ON public."user" USING btree (id);

alter table "public"."job" add constraint "Job_pkey" PRIMARY KEY using index "Job_pkey";

alter table "public"."resume" add constraint "Resume_pkey" PRIMARY KEY using index "Resume_pkey";

alter table "public"."user" add constraint "User_pkey" PRIMARY KEY using index "User_pkey";

alter table "public"."job" add constraint "Job_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public."user"(id) ON UPDATE CASCADE ON DELETE RESTRICT not valid;

alter table "public"."job" validate constraint "Job_user_id_fkey";

alter table "public"."job" add constraint "job_resume_id_fkey" FOREIGN KEY (resume_id) REFERENCES public.resume(id) not valid;

alter table "public"."job" validate constraint "job_resume_id_fkey";

alter table "public"."resume" add constraint "Resume_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public."user"(id) ON UPDATE CASCADE ON DELETE RESTRICT not valid;

alter table "public"."resume" validate constraint "Resume_user_id_fkey";

set check_function_bodies = off;

CREATE OR REPLACE FUNCTION public.get_avg_match_score(uid uuid)
 RETURNS numeric
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
BEGIN
  RETURN (
    SELECT COALESCE(AVG((analysis->'analysis'->'match_score')::numeric), 0)
    FROM public.job
    WHERE user_id = uid 
    AND analysis IS NOT NULL
  );
END;
$function$
;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$BEGIN
  INSERT INTO public."user" (id, email, created_at)
  VALUES (new.id, new.email, now());
  RETURN new;
END;$function$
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

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$function$
;

grant delete on table "public"."job" to "anon";

grant insert on table "public"."job" to "anon";

grant select on table "public"."job" to "anon";

grant update on table "public"."job" to "anon";

grant delete on table "public"."job" to "authenticated";

grant insert on table "public"."job" to "authenticated";

grant select on table "public"."job" to "authenticated";

grant update on table "public"."job" to "authenticated";

grant delete on table "public"."job" to "service_role";

grant insert on table "public"."job" to "service_role";

grant select on table "public"."job" to "service_role";

grant update on table "public"."job" to "service_role";

grant delete on table "public"."resume" to "anon";

grant insert on table "public"."resume" to "anon";

grant select on table "public"."resume" to "anon";

grant update on table "public"."resume" to "anon";

grant delete on table "public"."resume" to "authenticated";

grant insert on table "public"."resume" to "authenticated";

grant select on table "public"."resume" to "authenticated";

grant update on table "public"."resume" to "authenticated";

grant delete on table "public"."resume" to "service_role";

grant insert on table "public"."resume" to "service_role";

grant select on table "public"."resume" to "service_role";

grant update on table "public"."resume" to "service_role";

grant delete on table "public"."user" to "anon";

grant insert on table "public"."user" to "anon";

grant select on table "public"."user" to "anon";

grant update on table "public"."user" to "anon";

grant delete on table "public"."user" to "authenticated";

grant insert on table "public"."user" to "authenticated";

grant select on table "public"."user" to "authenticated";

grant update on table "public"."user" to "authenticated";

grant delete on table "public"."user" to "service_role";

grant insert on table "public"."user" to "service_role";

grant select on table "public"."user" to "service_role";

grant update on table "public"."user" to "service_role";


  create policy "Users can manage their jobs"
  on "public"."job"
  as permissive
  for all
  to authenticated
using ((auth.uid() = user_id))
with check ((auth.uid() = user_id));



  create policy "Users can manage their own resumes"
  on "public"."resume"
  as permissive
  for all
  to authenticated
using ((auth.uid() = user_id))
with check ((auth.uid() = user_id));



  create policy "Users can manage their own data"
  on "public"."user"
  as permissive
  for all
  to authenticated
using ((auth.uid() = id))
with check ((auth.uid() = id));


CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.job FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.resume FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


  create policy "Allow users to upload CVs 24bk_0"
  on "storage"."objects"
  as permissive
  for select
  to authenticated
using (((bucket_id = 'cvs'::text) AND (auth.uid() = ((storage.foldername(name))[1])::uuid)));



  create policy "Allow users to upload CVs 24bk_1"
  on "storage"."objects"
  as permissive
  for insert
  to authenticated
with check (((bucket_id = 'cvs'::text) AND (auth.uid() = ((storage.foldername(name))[1])::uuid)));



  create policy "Allow users to upload CVs 24bk_2"
  on "storage"."objects"
  as permissive
  for delete
  to authenticated
using (((bucket_id = 'cvs'::text) AND (auth.uid() = ((storage.foldername(name))[1])::uuid)));



