# Darshan Pramod Ausarkar — Full Stack Developer Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- **Dark / Light Theme Toggle** with `localStorage` persistence
- **Recruiter-First Layout**: Hero, Education, Technical Skills, Featured Projects, About Me, Certifications, and Contact
- **Interactive Project Showcase**: Category filtering, live search, and a detailed Architecture & Implemented Features modal for all 7 GitHub projects
- **Resume Integration**: Checks for `public/resume.pdf` and prompts gracefully when not yet uploaded
- **Brevo Contact Form**: Serverless API route (`api/contact.js`) powered by Brevo Transactional Email API with input validation and `mailto:` fallback
- **Custom 404 View**, SEO/Open Graph metadata, accessible keyboard navigation, and Back-to-Top button

## Getting Started

```bash
npm install
npm run dev
```

## Brevo Email Setup (Vercel)

1. Verify your sender email (`ausarkardarshan@gmail.com`) in your Brevo account under **Senders, Domains & Dedicated IPs**.
2. Generate a Brevo API v3 key under **SMTP & API → API Keys**.
3. In your Vercel project settings, add the following Environment Variables (see `.env.example`):
   - `BREVO_API_KEY`
   - `BREVO_SENDER_EMAIL` (`ausarkardarshan@gmail.com`)
   - `BREVO_SENDER_NAME` (`Darshan Portfolio Contact`)
   - `CONTACT_TO_EMAIL` (`ausarkardarshan@gmail.com`)
4. Redeploy on Vercel. The `/api/contact` serverless function keeps your Brevo API key strictly on the server.

## Build & Lint

```bash
npm run lint
npm run build
```

## Adding Your Resume

Place your ATS-friendly resume PDF at:

```text
public/resume.pdf
```
