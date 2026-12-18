alter table admin_sessions
  add column if not exists email text not null default '';
