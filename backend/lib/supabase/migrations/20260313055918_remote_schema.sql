


SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;


COMMENT ON SCHEMA "public" IS 'standard public schema';



CREATE EXTENSION IF NOT EXISTS "pg_graphql" WITH SCHEMA "graphql";






CREATE EXTENSION IF NOT EXISTS "pg_stat_statements" WITH SCHEMA "extensions";






CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "extensions";






CREATE EXTENSION IF NOT EXISTS "supabase_vault" WITH SCHEMA "vault";






CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA "extensions";





SET default_tablespace = '';

SET default_table_access_method = "heap";


CREATE TABLE IF NOT EXISTS "public"."accommodations" (
    "accommodation_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "student_number" "text",
    "bed_id" "uuid",
    "application_id" "uuid",
    "move_in_date" "date" NOT NULL,
    "move_out_date" "date" NOT NULL
);


ALTER TABLE "public"."accommodations" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."amenities" (
    "amenity_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "amenity_name" "text" NOT NULL
);


ALTER TABLE "public"."amenities" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."application_management" (
    "application_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "user_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL
);


ALTER TABLE "public"."application_management" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."applications" (
    "application_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "student_number" "text",
    "property_id" "uuid",
    "application_date" "date" NOT NULL,
    "application_status" "text" NOT NULL
);


ALTER TABLE "public"."applications" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."beds" (
    "bed_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "room_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "bed_number" smallint NOT NULL,
    "status" "text" NOT NULL
);


ALTER TABLE "public"."beds" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."billing" (
    "billing_id" "uuid" DEFAULT "extensions"."uuid_generate_v4"() NOT NULL,
    "student_id" "uuid",
    "accommodation_id" "uuid",
    "amount" numeric(10,2),
    "billing_status" "text",
    "due_date" "date",
    "created_at" timestamp with time zone DEFAULT "now"()
);


ALTER TABLE "public"."billing" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."housing_admins" (
    "user_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "verification_status" "text",
    "type" "text"
);


ALTER TABLE "public"."housing_admins" OWNER TO "postgres";


COMMENT ON TABLE "public"."housing_admins" IS 'Represents property administrators';



CREATE TABLE IF NOT EXISTS "public"."landmarks" (
    "property_id" "uuid",
    "landmark_name" "text" NOT NULL
);


ALTER TABLE "public"."landmarks" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."properties" (
    "property_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "property_name" "text" NOT NULL,
    "property_type" "text" NOT NULL,
    "status" "text" NOT NULL,
    "description" "text" NOT NULL,
    "price_range" numeric(10,2) NOT NULL,
    "address" "text" NOT NULL,
    "longitude" double precision NOT NULL,
    "latitude" double precision NOT NULL
);


ALTER TABLE "public"."properties" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."property_admins" (
    "user_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "property_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL
);


ALTER TABLE "public"."property_admins" OWNER TO "postgres";


COMMENT ON TABLE "public"."property_admins" IS 'Links housing admins to properties they manage';



CREATE TABLE IF NOT EXISTS "public"."property_amenities" (
    "property_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "amenity_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL
);


ALTER TABLE "public"."property_amenities" OWNER TO "postgres";


COMMENT ON TABLE "public"."property_amenities" IS 'Links amenities to properties';



CREATE TABLE IF NOT EXISTS "public"."property_rules" (
    "property_id" "uuid" NOT NULL,
    "rules_and_policy" "text" NOT NULL
);


ALTER TABLE "public"."property_rules" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."room_prices" (
    "price_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "room_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "price" numeric NOT NULL,
    "effective_date" "date" NOT NULL
);


ALTER TABLE "public"."room_prices" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."rooms" (
    "room_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "property_id" "uuid",
    "room_type" "text" NOT NULL,
    "capacity" integer NOT NULL
);


ALTER TABLE "public"."rooms" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."students" (
    "user_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "student_number" "text" NOT NULL,
    "enrollment_status" "text" NOT NULL
);


ALTER TABLE "public"."students" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."system_admin" (
    "user_id" "uuid" NOT NULL,
    "admin_level" integer
);


ALTER TABLE "public"."system_admin" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."users" (
    "user_id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "email" "text" NOT NULL,
    "full_name" "text" NOT NULL,
    "contact_info" "text" NOT NULL,
    "role" "text" NOT NULL,
    "date_registered" "date" DEFAULT "now"(),
    "password" "text" NOT NULL
);


ALTER TABLE "public"."users" OWNER TO "postgres";


ALTER TABLE ONLY "public"."housing_admins"
    ADD CONSTRAINT "HOUSING_ADMIN_pkey" PRIMARY KEY ("user_id");



ALTER TABLE ONLY "public"."accommodations"
    ADD CONSTRAINT "accommodations_pkey" PRIMARY KEY ("accommodation_id");



ALTER TABLE ONLY "public"."amenities"
    ADD CONSTRAINT "amenity_amenity_name_key" UNIQUE ("amenity_name");



ALTER TABLE ONLY "public"."amenities"
    ADD CONSTRAINT "amenity_pkey" PRIMARY KEY ("amenity_id");



ALTER TABLE ONLY "public"."application_management"
    ADD CONSTRAINT "application_management_pkey" PRIMARY KEY ("application_id");



ALTER TABLE ONLY "public"."applications"
    ADD CONSTRAINT "applications_pkey" PRIMARY KEY ("application_id");



ALTER TABLE ONLY "public"."beds"
    ADD CONSTRAINT "bed_pkey" PRIMARY KEY ("bed_id");



ALTER TABLE ONLY "public"."billing"
    ADD CONSTRAINT "billing_pkey" PRIMARY KEY ("billing_id");



ALTER TABLE ONLY "public"."properties"
    ADD CONSTRAINT "properties_pkey" PRIMARY KEY ("property_id");



ALTER TABLE ONLY "public"."property_admins"
    ADD CONSTRAINT "property_admin_pkey" PRIMARY KEY ("user_id", "property_id");



ALTER TABLE ONLY "public"."property_amenities"
    ADD CONSTRAINT "property_amenity_pkey" PRIMARY KEY ("property_id", "amenity_id");



ALTER TABLE ONLY "public"."property_rules"
    ADD CONSTRAINT "property_rules_pkey" PRIMARY KEY ("property_id");



ALTER TABLE ONLY "public"."room_prices"
    ADD CONSTRAINT "room_prices_pkey" PRIMARY KEY ("price_id");



ALTER TABLE ONLY "public"."rooms"
    ADD CONSTRAINT "rooms_pkey" PRIMARY KEY ("room_id");



ALTER TABLE ONLY "public"."students"
    ADD CONSTRAINT "student_pkey" PRIMARY KEY ("user_id");



ALTER TABLE ONLY "public"."students"
    ADD CONSTRAINT "student_student_number_key" UNIQUE ("student_number");



ALTER TABLE ONLY "public"."students"
    ADD CONSTRAINT "student_user_id_key" UNIQUE ("user_id");



ALTER TABLE ONLY "public"."system_admin"
    ADD CONSTRAINT "system_admin_pkey" PRIMARY KEY ("user_id");



ALTER TABLE ONLY "public"."users"
    ADD CONSTRAINT "users_email_key" UNIQUE ("email");



ALTER TABLE ONLY "public"."users"
    ADD CONSTRAINT "users_pkey" PRIMARY KEY ("user_id");



ALTER TABLE ONLY "public"."accommodations"
    ADD CONSTRAINT "accommodations_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "public"."applications"("application_id");



ALTER TABLE ONLY "public"."accommodations"
    ADD CONSTRAINT "accommodations_bed_id_fkey" FOREIGN KEY ("bed_id") REFERENCES "public"."beds"("bed_id");



ALTER TABLE ONLY "public"."accommodations"
    ADD CONSTRAINT "accommodations_student_number_fkey" FOREIGN KEY ("student_number") REFERENCES "public"."students"("student_number");



ALTER TABLE ONLY "public"."application_management"
    ADD CONSTRAINT "application_management_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "public"."applications"("application_id");



ALTER TABLE ONLY "public"."application_management"
    ADD CONSTRAINT "application_management_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."housing_admins"("user_id");



ALTER TABLE ONLY "public"."applications"
    ADD CONSTRAINT "applications_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id");



ALTER TABLE ONLY "public"."applications"
    ADD CONSTRAINT "applications_student_number_fkey" FOREIGN KEY ("student_number") REFERENCES "public"."students"("student_number");



ALTER TABLE ONLY "public"."beds"
    ADD CONSTRAINT "bed_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "public"."rooms"("room_id");



ALTER TABLE ONLY "public"."billing"
    ADD CONSTRAINT "billing_accommodation_id_fkey" FOREIGN KEY ("accommodation_id") REFERENCES "public"."accommodations"("accommodation_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."billing"
    ADD CONSTRAINT "billing_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "public"."students"("user_id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."housing_admins"
    ADD CONSTRAINT "housing_admin_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON UPDATE CASCADE ON DELETE CASCADE;



ALTER TABLE ONLY "public"."landmarks"
    ADD CONSTRAINT "landmarks_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id");



ALTER TABLE ONLY "public"."property_admins"
    ADD CONSTRAINT "property_admin_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id") ON UPDATE CASCADE ON DELETE CASCADE;



ALTER TABLE ONLY "public"."property_admins"
    ADD CONSTRAINT "property_admin_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."housing_admins"("user_id") ON UPDATE CASCADE ON DELETE CASCADE;



ALTER TABLE ONLY "public"."property_amenities"
    ADD CONSTRAINT "property_amenity_amenity_id_fkey" FOREIGN KEY ("amenity_id") REFERENCES "public"."amenities"("amenity_id") ON UPDATE CASCADE ON DELETE CASCADE;



ALTER TABLE ONLY "public"."property_amenities"
    ADD CONSTRAINT "property_amenity_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id");



ALTER TABLE ONLY "public"."property_rules"
    ADD CONSTRAINT "property_rules_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id");



ALTER TABLE ONLY "public"."room_prices"
    ADD CONSTRAINT "room_prices_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "public"."rooms"("room_id");



ALTER TABLE ONLY "public"."rooms"
    ADD CONSTRAINT "rooms_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id");



ALTER TABLE ONLY "public"."students"
    ADD CONSTRAINT "student_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id");



ALTER TABLE ONLY "public"."system_admin"
    ADD CONSTRAINT "system_admin_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE CASCADE;



ALTER TABLE "public"."accommodations" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."amenities" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."application_management" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."applications" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."beds" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."billing" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."housing_admins" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."landmarks" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."properties" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."property_admins" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."property_amenities" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."property_rules" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."room_prices" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."rooms" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."students" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."system_admin" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."users" ENABLE ROW LEVEL SECURITY;




ALTER PUBLICATION "supabase_realtime" OWNER TO "postgres";


GRANT USAGE ON SCHEMA "public" TO "postgres";
GRANT USAGE ON SCHEMA "public" TO "anon";
GRANT USAGE ON SCHEMA "public" TO "authenticated";
GRANT USAGE ON SCHEMA "public" TO "service_role";








































































































































































GRANT ALL ON TABLE "public"."accommodations" TO "anon";
GRANT ALL ON TABLE "public"."accommodations" TO "authenticated";
GRANT ALL ON TABLE "public"."accommodations" TO "service_role";



GRANT ALL ON TABLE "public"."amenities" TO "anon";
GRANT ALL ON TABLE "public"."amenities" TO "authenticated";
GRANT ALL ON TABLE "public"."amenities" TO "service_role";



GRANT ALL ON TABLE "public"."application_management" TO "anon";
GRANT ALL ON TABLE "public"."application_management" TO "authenticated";
GRANT ALL ON TABLE "public"."application_management" TO "service_role";



GRANT ALL ON TABLE "public"."applications" TO "anon";
GRANT ALL ON TABLE "public"."applications" TO "authenticated";
GRANT ALL ON TABLE "public"."applications" TO "service_role";



GRANT ALL ON TABLE "public"."beds" TO "anon";
GRANT ALL ON TABLE "public"."beds" TO "authenticated";
GRANT ALL ON TABLE "public"."beds" TO "service_role";



GRANT ALL ON TABLE "public"."billing" TO "anon";
GRANT ALL ON TABLE "public"."billing" TO "authenticated";
GRANT ALL ON TABLE "public"."billing" TO "service_role";



GRANT ALL ON TABLE "public"."housing_admins" TO "anon";
GRANT ALL ON TABLE "public"."housing_admins" TO "authenticated";
GRANT ALL ON TABLE "public"."housing_admins" TO "service_role";



GRANT ALL ON TABLE "public"."landmarks" TO "anon";
GRANT ALL ON TABLE "public"."landmarks" TO "authenticated";
GRANT ALL ON TABLE "public"."landmarks" TO "service_role";



GRANT ALL ON TABLE "public"."properties" TO "anon";
GRANT ALL ON TABLE "public"."properties" TO "authenticated";
GRANT ALL ON TABLE "public"."properties" TO "service_role";



GRANT ALL ON TABLE "public"."property_admins" TO "anon";
GRANT ALL ON TABLE "public"."property_admins" TO "authenticated";
GRANT ALL ON TABLE "public"."property_admins" TO "service_role";



GRANT ALL ON TABLE "public"."property_amenities" TO "anon";
GRANT ALL ON TABLE "public"."property_amenities" TO "authenticated";
GRANT ALL ON TABLE "public"."property_amenities" TO "service_role";



GRANT ALL ON TABLE "public"."property_rules" TO "anon";
GRANT ALL ON TABLE "public"."property_rules" TO "authenticated";
GRANT ALL ON TABLE "public"."property_rules" TO "service_role";



GRANT ALL ON TABLE "public"."room_prices" TO "anon";
GRANT ALL ON TABLE "public"."room_prices" TO "authenticated";
GRANT ALL ON TABLE "public"."room_prices" TO "service_role";



GRANT ALL ON TABLE "public"."rooms" TO "anon";
GRANT ALL ON TABLE "public"."rooms" TO "authenticated";
GRANT ALL ON TABLE "public"."rooms" TO "service_role";



GRANT REFERENCES,TRIGGER,TRUNCATE,MAINTAIN ON TABLE "public"."students" TO "anon";
GRANT REFERENCES,TRIGGER,TRUNCATE,MAINTAIN ON TABLE "public"."students" TO "authenticated";
GRANT ALL ON TABLE "public"."students" TO "service_role";



GRANT ALL ON TABLE "public"."system_admin" TO "anon";
GRANT ALL ON TABLE "public"."system_admin" TO "authenticated";
GRANT ALL ON TABLE "public"."system_admin" TO "service_role";



GRANT ALL ON TABLE "public"."users" TO "anon";
GRANT ALL ON TABLE "public"."users" TO "authenticated";
GRANT ALL ON TABLE "public"."users" TO "service_role";









ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "service_role";































drop extension if exists "pg_net";

revoke delete on table "public"."students" from "anon";

revoke insert on table "public"."students" from "anon";

revoke select on table "public"."students" from "anon";

revoke update on table "public"."students" from "anon";

revoke delete on table "public"."students" from "authenticated";

revoke insert on table "public"."students" from "authenticated";

revoke select on table "public"."students" from "authenticated";

revoke update on table "public"."students" from "authenticated";


