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

`/api/contact` supports **both** Brevo SMTP Relay (`xsmtpsib-...` keys via `nodemailer`) and Brevo REST API v3 (`xkeysib-...` keys).

1. Verify your sender email (`ausarkardarshan@gmail.com`) in your Brevo account under **Senders, Domains & Dedicated IPs**.
2. In **Vercel → Project Settings → Environment Variables**, add either **SMTP credentials** (recommended with an `xsmtpsib-...` key) or **API v3 key** (see `.env.example`):
   - `BREVO_SMTP_HOST` = `smtp-relay.brevo.com`
   - `BREVO_SMTP_PORT` = `587`
   - `BREVO_SMTP_USER` = your Brevo SMTP login (e.g., `...@smtp-brevo.com`)
   - `BREVO_SMTP_KEY` = your Brevo SMTP key (`xsmtpsib-...`)
   - `BREVO_SENDER_EMAIL` = `ausarkardarshan@gmail.com`
   - `BREVO_SENDER_NAME` = `Darshan Portfolio Contact`
   - `CONTACT_TO_EMAIL` = `ausarkardarshan@gmail.com`
3. Redeploy on Vercel. Never commit `.env` or secret keys to GitHub.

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
