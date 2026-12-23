# MuzixHub

MuzixHub is a music player for a shared catalog. Admins upload songs and albums. Listeners build playlists, follow artists and start Pulse sessions to listen together.

## Run it locally

Use Node.js 22 or 24 and npm. You'll need a Supabase project with the MuzixHub schema.

```sh
git clone https://github.com/premingg/muzixhub-landing.git
cd muzixhub-landing
npm ci
```

Copy `.env.example` to `.env.local` and fill in both values from your Supabase project.

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Run `npm run dev` and open [localhost:8080](http://localhost:8080). If the port is busy, use the address Vite prints. Restart Vite after changing the environment file.

## Connect a new backend

If you already have a working MuzixHub backend, use its existing settings. A frontend redesign doesn't require a database reset.

1. Review the SQL in [supabase/migrations](supabase/migrations) before applying it to a fresh project in timestamp order. The Pulse migration drops the older room tables. Back up existing data before migrating an older installation.
2. Enable email sign-in. Check that the `avatars` and `covers` storage buckets exist and that Realtime includes `pulse_sessions`.
3. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in your Supabase Edge Function secrets. The bot needs to be able to post in that chat. Keep those secrets out of the browser and out of Git.
4. Check the project reference in [supabase/config.toml](supabase/config.toml). Deploy [telegram-upload](supabase/functions/telegram-upload) and [telegram-stream](supabase/functions/telegram-stream) to the same project the app uses.

The browser sends uploaded audio and artwork to the upload function. Supabase stores song metadata and Telegram file IDs. The stream function serves the media. Profile pictures and custom playlist covers use Supabase Storage.

## Use the admin panel

Sign up first. A project administrator can assign the account the `admin` role in `public.user_roles` using the account's Supabase Auth user ID. Selecting Admin on the sign-in screen checks the role and never grants it.

- On a phone, tap **Admin** in the bottom bar or **Profile → Admin panel**. Open the menu in the upper left to switch tools. Tap **App** to return to Home.
- On a laptop, open **Admin Panel** in the sidebar.

| Page | What you can do |
| --- | --- |
| Dashboard | Check play counts and the seven most played tracks |
| Upload Song | Add audio, artwork, artist credits and moods |
| Bulk Upload | Select several MP3s and review their tags before uploading |
| Upload Album | Set the cover and edit the track list |
| Manage Songs | Preview a track, replace its files or edit its details |
| Manage Albums | Create an album or change which tracks belong to it |
| Manage Artists | Add an artist, edit their bio or change their photo |

## Listen and share

- **Home** shows recent plays, moods and the song catalog. Filter by artist before tapping **Surprise me** to limit the pick to those artists.
- **Explore** has trending tracks, new releases, a hanging album carousel and genre filters.
- **Library** holds liked tracks, pinned playlists and artists you follow. Song, playlist and artist links have public pages.
- **Pulse** lets friends join a session with a code and share playback and a queue.
- **Profile** shows listening streaks, a heatmap and your most played music.

Use Space to pause or resume, Left and Right to change tracks, and Up and Down to adjust volume. The shortcuts leave typing and menu controls alone.

## Check a change

| Command | What it checks |
| --- | --- |
| `npm test` | Vitest and React Testing Library tests with mocked sessions and music data |
| `npm run typecheck` | TypeScript types in the React app |
| `npm run lint` | ESLint rules for the project |
| `npm run build` | Production assets, PWA manifest and service worker |
| `npm run preview` | Local preview of the production build |

Before deploying, test an upload with a file you own, play it on another device and check Pulse with two accounts. The automated tests don't contact a live backend.

## Project layout

React and TypeScript run on Vite. Tailwind CSS and Framer Motion handle styling and animation. Zustand keeps playback and sign-in state across pages.

- [src/App.tsx](src/App.tsx) defines public, listener and admin routes.
- [src/components/layout](src/components/layout) contains both navigation systems and the mini player.
- [src/pages/admin](src/pages/admin) contains the dashboard, upload forms and catalog editors.
- [src/store](src/store) manages authentication, playback and queue state.
- [src/test](src/test) contains the regression tests.

For hosting, serve `dist/` and point client routes back to `index.html`. [vercel.json](vercel.json) includes the rewrite for Vercel. Set both Vite variables before building.
