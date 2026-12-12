-- SECURITY DEFINER helpers use an empty search_path so objects in writable schemas cannot shadow built-ins.
alter function public.is_organization_member(uuid) set search_path = '';
alter function public.has_organization_role(uuid, text[]) set search_path = '';
alter function public.handle_new_user_business() set search_path = '';
