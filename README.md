# Maryam Jabbar — Portfolio + AI Assistant

A dark, bold portfolio site with a live AI assistant embedded in the hero section, grounded in Maryam's
real education, projects, and skills. Built with plain HTML/CSS/JS + a Vercel serverless function.

- No frameworks, no build step for the frontend.
- The AI agent runs server-side via a Vercel Function (`/api/chat.js`), calling **Groq's free API**
  (Llama 3.3 70B) — no credit card required.

---

## 1. Get a free Groq API key (5 minutes)

1. Go to **https://console.groq.com**
2. Sign up (free — Google or email works)
3. In the left sidebar, click **API Keys**
4. Click **Create API Key**, name it `portfolio`, copy the key immediately (you won't see it again)
5. Keep it somewhere safe for now — you'll paste it into Vercel in step 4

Groq's free tier is generous enough for a portfolio chatbot (thousands of requests/day). No card needed.

---

## 2. Put the project on GitHub

You need a GitHub account (free) — you already have one: `github.com/maryam884`.

1. Go to **https://github.com/new**
2. Repository name: `portfolio` (or anything you like)
3. Keep it **Public**
4. Don't initialize with a README (we already have one) — click **Create repository**
5. On your computer, open a terminal in this project folder and run:

```bash
git init
git add .
git commit -m "Initial commit: portfolio + AI assistant"
git branch -M main
git remote add origin https://github.com/maryam884/portfolio.git
git push -u origin main
```

(Replace the URL if you named the repo something else.)

> **Important:** `.env` and `.env.local` are already in `.gitignore` — your API key will never be
> pushed to GitHub. You'll add it directly in Vercel's dashboard instead (step 4).

---

## 3. Create a free Vercel account

1. Go to **https://vercel.com/signup**
2. Choose **Continue with GitHub** and authorize it — this lets Vercel deploy straight from your repo

---

## 4. Deploy

1. In the Vercel dashboard, click **Add New → Project**
2. Select your `portfolio` repository and click **Import**
3. Framework Preset: leave it as **Other** (it's a static site + serverless function — Vercel
   auto-detects the `/api` folder)
4. Before clicking Deploy, open **Environment Variables** and add:
   - **Key**: `GROQ_API_KEY`
   - **Value**: paste the key you copied in step 1
5. Click **Deploy**

Vercel will build and deploy in under a minute. You'll land on a screen with confetti and a URL like:

```
https://portfolio-maryam884.vercel.app
```

**That URL is your public link — this is what you submit for the capstone.**

---

## 5. Test the AI assistant

Open your live URL, try the console at the top:
- "What projects has Maryam worked on?"
- "What are her technical skills?"
- "Is she looking for an internship?"

If it replies, the agent is live end-to-end. If you get an error message in the console, check:
- Vercel dashboard → your project → **Settings → Environment Variables** → confirm `GROQ_API_KEY` is set
- Vercel dashboard → your project → **Deployments → (latest) → Functions → api/chat** → check logs for errors

---

## 6. (Optional) Custom domain

Free `.vercel.app` subdomains work fine for internship submissions. If you want a custom domain later:
Vercel dashboard → your project → **Settings → Domains** → add a domain you own.

---

## 7. Updating the site later

Any time you `git push` to `main`, Vercel automatically redeploys. No manual redeploy step needed.

```bash
git add .
git commit -m "Update projects section"
git push
```

---

## Project structure

```
portfolio/
├── index.html          # all page content
├── css/style.css        # dark theme, indigo→amber signature gradient
├── js/main.js            # nav, hero animation, chat console logic
├── api/chat.js            # serverless function — AI agent backend (Groq)
├── package.json
├── .env.example           # template for local testing only
└── .gitignore
```

## Local testing (optional)

To test the AI agent locally before deploying:

```bash
npm install -g vercel
vercel dev
```

Create a `.env.local` file (copy `.env.example`) with your real Groq key, then visit
`http://localhost:3000`.
