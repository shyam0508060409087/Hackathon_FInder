# HackRadar 🚀

A production-ready, fully automated Hackathon Discovery & Notification Platform running $0/month.

Built with **Next.js 14**, **Tailwind CSS**, and **Supabase**...

## Features

- **Automated Aggregation:** Scraping pipeline connects to Devpost, Devfolio, MLH, and Unstop. 
- **Filtering & Search:** Find events by region, format (online/in-person), themes, and timeline.
- **Personalized Alerts:** Setup a profile to get email digests (via Resend) when new hackathons match your preferences.
- **Glassmorphic UI:** Modern dark-theme aesthetic powered by Framer Motion and Tailwind.
- **100% Free Stack:** Uses Vercel (Hosting), Supabase (Database/Auth), Resend (Emails), Upstash (Redis), and GitHub Actions (Cron).

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/hackradar.git
cd hackradar
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file by copying the template:

```bash
cp .env.example .env.local
```

Fill in the variables:

**Supabase** (Database & Auth):
- Create a project on [Supabase](https://supabase.com/).
- Get the URL and Anon Key from `Project Settings > API`.
- Get the Service Role Key for backend operations.
- Run the SQL script found at `lib/db/schema.sql` in the Supabase SQL Editor to set up the tables and RLS policies.
- Go to `Authentication > Providers` and enable Google OAuth and Email Link.

**Resend** (Emails):
- Create an account on [Resend](https://resend.com/).
- Generate an API KEY.

**Upstash** (Caching):
- Create a Redis DB on [Upstash](https://upstash.com/).
- Copy the REST URL and Token.

**Cron Secret**:
- Generate a random string (e.g. `openssl rand -base64 32`) and set `CRON_SECRET=your_string`. You'll configure this in GitHub or Vercel to protect the fetch API.

### 3. Run the App Locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### 4. Running the Scrapers

You can manually trigger the data pipeline locally:
- Make sure `CRON_SECRET` is set in your `.env.local`
- Make a cURL request or use Postman to `GET http://localhost:3000/api/hackathons/fetch` with the header `Authorization: Bearer <your-cron-secret>`.

## Deployment

1. Push the code to GitHub.
2. Link the repository to Vercel. Vercel will automatically detect Next.js.
3. Configure **ALL** the Environment Variables in the Vercel project settings.
4. Deploy the project.
5. In your GitHub Repo, go to `Settings > Secrets and variables > Actions`. Add two Repository Secrets:
   - `PROD_URL`: Your Vercel domain (e.g., `https://hackradar.vercel.app`)
   - `CRON_SECRET`: The same secret you defined previously.

The GitHub action will now automatically scrape new hackathons and dispatch notification emails every 6 hours!

### Vercel Cron

Alternatively, you can delete the `.github` folder and use `vercel.json` if you are on a Vercel Pro plan, or stay within free tier limits. The `vercel.json` is already configured for one cron execution per day. 

## Disclaimer

Data scraping depends on the structure of third-party platforms. If MLH or Unstop changes their DOM, the Cheerio scrapers in `lib/scrapers/mlh.ts` and `lib/scrapers/unstop.ts` will need to be updated.
