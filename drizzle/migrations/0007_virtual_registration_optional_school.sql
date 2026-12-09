CREATE OR REPLACE FUNCTION public.register_biomedical_innovations(_first_name text, _last_name text, _email text, _grade text, _school text DEFAULT 'N/A', _comments text DEFAULT NULL, _website text DEFAULT '')
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $function$
DECLARE submission_id uuid; clean_email text := lower(trim(_email)); clean_comments text := nullif(trim(coalesce(_comments, '')), '');
BEGIN
 IF coalesce(_website, '') <> '' THEN RAISE EXCEPTION 'Registration could not be saved.'; END IF;
 IF _first_name IS NULL OR length(trim(_first_name)) NOT BETWEEN 1 AND 100 OR _last_name IS NULL OR length(trim(_last_name)) NOT BETWEEN 1 AND 100
 OR clean_email IS NULL OR length(clean_email) > 255 OR clean_email !~ '^[A-Za-z0-9.!#$%&''*+/=?^_`{|}~-]+@[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?)+$'
 OR _grade IS NULL OR _grade NOT IN ('9','10','11','12') OR _school IS NULL OR length(trim(_school)) NOT BETWEEN 1 AND 200 OR length(coalesce(clean_comments,'')) > 2000
 THEN RAISE EXCEPTION 'Please enter valid registration details.'; END IF;
 INSERT INTO public.registrations(first_name,last_name,email,grade,school,event_name,questions)
 VALUES(trim(_first_name),trim(_last_name),clean_email,_grade,trim(_school),'Biomedical Innovations, December 12, 2026',clean_comments) RETURNING id INTO submission_id;
 RETURN submission_id;
END;
$function$;
REVOKE ALL ON FUNCTION public.register_biomedical_innovations(text,text,text,text,text,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.register_biomedical_innovations(text,text,text,text,text,text,text) TO anon, authenticated, service_role;