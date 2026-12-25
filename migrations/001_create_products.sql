create table if not exists products (
  id text primary key,
  brand text not null,
  name text not null,
  image_url text not null,
  lowest_ask integer not null check (lowest_ask >= 0),
  last_sale integer not null check (last_sale >= 0),
  condition text not null default 'New',
  category text not null default 'Sneakers',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists admin_sessions (
  token text primary key,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists products_created_at_idx on products (created_at desc);
create index if not exists admin_sessions_expires_at_idx on admin_sessions (expires_at);
