# Faisalabad Rent A Car Website

Fully functional public rent-a-car website built with Next.js, Tailwind CSS, WhatsApp booking, and optional Supabase booking storage.

## Run Locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Supabase Booking Storage

1. Create a Supabase project.
2. Open Supabase SQL editor.
3. Run the SQL in `supabase-bookings.sql`.
4. Copy `.env.example` to `.env.local`.
5. Add:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_WHATSAPP_NUMBER=923001234567
NEXT_PUBLIC_BUSINESS_PHONE=923001234567
```

Without Supabase variables, the booking form still validates and WhatsApp booking works, but requests are not saved in a database.

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add the same environment variables in Vercel project settings.
4. Deploy.

The site can run first on the free Vercel URL. A custom domain can be connected later.
