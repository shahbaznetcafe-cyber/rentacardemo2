create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  pickup_location text not null,
  dropoff_location text,
  pickup_date date not null,
  pickup_time text not null,
  return_date date,
  return_time text,
  car_type text not null,
  rental_type text not null,
  trip_type text not null,
  message text,
  whatsapp_url text,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;
