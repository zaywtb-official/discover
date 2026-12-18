create table if not exists accounts (
  email text primary key,
  name text not null default '',
  avatar_url text not null default '',
  status text not null default 'Active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists user_sessions (
  token text primary key,
  email text not null references accounts(email) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists user_sessions_expires_at_idx on user_sessions (expires_at);
create index if not exists user_sessions_email_idx on user_sessions (email);

create table if not exists purchases (
  id text primary key,
  email text not null references accounts(email) on delete cascade,
  product_name text not null,
  brand text not null default '',
  image_url text not null default '',
  amount_cents integer not null check (amount_cents >= 0),
  status text not null default 'Completed',
  purchased_at timestamptz not null default now()
);

create index if not exists purchases_email_idx on purchases (email, purchased_at desc);

create table if not exists payment_methods (
  id text primary key,
  email text not null references accounts(email) on delete cascade,
  brand text not null,
  last4 text not null,
  exp_month integer not null check (exp_month between 1 and 12),
  exp_year integer not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists payment_methods_email_idx on payment_methods (email);
