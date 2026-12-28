# ROYLEX: from your Windows PC to a live site

VS Code → GitHub → Vercel. Every later `git push` updates the site by itself.

## 1. Install once

- **Node.js**, the LTS version: https://nodejs.org
- **Git**: https://git-scm.com/download/win (keep the default options)
- **VS Code**: https://code.visualstudio.com

Restart VS Code after installing. Accounts needed: **GitHub** and **Vercel** (sign up to Vercel with GitHub).

> **Vercel plan:** the free Hobby plan is for personal, non-commercial use. A consulting firm's site needs a paid plan. Check the current price at https://vercel.com/pricing.

## 2. Run the site on your PC

1. Right-click `roylex.zip` → **Extract All**, to a simple folder such as `C:\Projects`. Avoid OneDrive folders: they slow down `node_modules` and can lock files.
2. In VS Code: **File → Open Folder**, and choose the `roylex` folder that contains `package.json`.
3. **Terminal → New Terminal**, then:

```powershell
npm install
npm run dev
```

4. Open http://localhost:3000. Press `Ctrl+C` in the terminal to stop.

If you see *running scripts is disabled on this system*, run this once and try again:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## 3. Add your details

| File | What it holds |
| --- | --- |
| `site.config.ts` | Email, phone, address, hours, team, privacy contact |
| `content/fr.ts` | All French text |
| `content/en.ts` | All English text |
| `app/globals.css` | Colours (first lines) and layout |
| `public/logo/` | Logo files (SVG and PNG) for the site, letters and social media |

Anything still empty shows as a yellow **To add** note. If you add or remove a service, do it in both languages and in the same order.

Before pushing, check that the site builds:

```powershell
npm run build
```

## 4. Push to GitHub

Create an empty **private** repository named `roylex` at https://github.com/new. Don't add a README or .gitignore. Then, in the VS Code terminal:

```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"

git init -b main
git add .
git commit -m "First version of the ROYLEX site"
git remote add origin https://github.com/YOUR-USERNAME/roylex.git
git push -u origin main
```

A browser window asks you to sign in to GitHub the first time.

## 5. Deploy on Vercel

1. Go to https://vercel.com/new and import the `roylex` repository. If it isn't listed, adjust the GitHub app permissions from that screen.
2. Leave the settings as detected: **Next.js**, root directory `./`.
3. Click **Deploy**. You get an address ending in `.vercel.app`.

## 6. Turn on the contact form

Until this step is done, the form tells visitors that the message was not sent.

1. Create an account at https://resend.com, then add and verify your domain there (it gives you DNS records to copy to your domain provider).
2. Create an API key.
3. In Vercel: **Project → Settings → Environment Variables**, add:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | the key from Resend |
| `CONTACT_TO` | `info@roylex.ca` |
| `CONTACT_FROM` | `ROYLEX <site@roylex.ca>` |

4. **Deployments → latest → Redeploy**. New variables only apply to new deployments.
5. Send yourself a test message in each language.

Never put the API key in a file that you push to GitHub.

## 7. Connect your domain

1. **Project → Settings → Domains**, add your domain, and copy the DNS records shown to your domain provider.
2. Add the variable `NEXT_PUBLIC_SITE_URL` with the full address, for example `https://www.roylex.ca`, and redeploy.

## 8. Before you announce the site

- [ ] No yellow **To add** note left on the About, Contact and Privacy pages, in both languages
- [ ] Services listed match what you are qualified and licensed to offer
- [ ] Privacy policy reviewed against the rules that apply in your province
- [ ] Contact form tested
- [ ] In `site.config.ts`, `published: true`. Until then, search engines are asked not to list the site.

## Updating the site later

```powershell
git add .
git commit -m "Describe the change"
git push
```

Vercel publishes the new version, usually within a few minutes. If a build fails, the previous version stays online: open the failed deployment and read the first error in **Build Logs**.
