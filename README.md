# Kenya Near Swipe

Location-based online dating app for people in Kenya.

## Features (MVP Demo)

- User registration/login (demo mode)
- Profile setup (name, age, bio, interests, county)
- GPS/location tracking (browser Geolocation, falls back to Nairobi)
- Matching algorithm with swipe (like/pass), distance calculation
- Filters: county, age, distance
- Matches list
- Real-time chat simulation
- Photo displays (Unsplash placeholders)
- Safety: Report button
- Premium / M-Pesa placeholder
- Kenyan localization: counties (Nairobi, Mombasa, Kisumu, Kiambu), Sheng vibes

## Tech

- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- Ready for Netlify deployment
- Mock data for users

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deployment

1. This repo is already on GitHub: https://github.com/gachiesamuel14/kenya-near-swipe
2. In Netlify: Link the site `kenya-near-swipe` (site ID: bb00348c-5d5c-4bb9-b962-18d93efbb87f) to this GitHub repo.
3. Build command: `npm run build`
4. Publish directory: `.next` (Netlify auto-detects Next.js)

For production: add real auth (Netlify Identity/Supabase), DB, image uploads, M-Pesa.

## Next Steps

- Real auth & database
- Image uploads
- Push notifications
- Advanced matching
- M-Pesa integration