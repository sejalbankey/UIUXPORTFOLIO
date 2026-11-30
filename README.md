# Sejal Bankey · UI/UX Portfolio

Personal portfolio of **Sejal Bankey**, final-year UI/UX design student at D. Y. Patil School of Design, Lohegaon, India.

**Live site:** https://YOUR-GITHUB-USERNAME.github.io/portfolio/  *(replace with your GitHub username, see Deploy below)*

**Contact:** sjlban2000@gmail.com · 8839619420 · [LinkedIn](https://www.linkedin.com/in/sejal-bankey-037a61373) · [Behance](https://www.behance.net/sejalbankey)

## What's inside

- Animated landing hero with an interactive particle name and a cursor-following illustration
- Five full case studies: Decision-Ready Maintenance Guidance, SETU, UIDAI redesign, UX for Futuristic Tech (Farming), LocalFurnish
- Internship experience with the Aapke Lawyer case study (interactive screen gallery)
- Skills, recognition and certificates, resume section and downloadable resume PDF
- Responsive layout (mobile, tablet, desktop), keyboard-accessible, respects reduced-motion settings
- SEO basics: meta tags, Open Graph / Twitter cards, JSON-LD, sitemap, robots.txt

## Tech

Plain HTML, CSS and vanilla JavaScript. **No build step and no npm dependencies.** Pages are served as-is.
Runtime libraries load from CDNs: [Three.js 0.170](https://threejs.org) and [GSAP 3.12](https://gsap.com) (hero particles) via jsDelivr, and Google Fonts (Inter, Kanit, Fraunces, Outfit). The site uses hash routing (`#/p/<project>`), so deep links work on GitHub Pages without server rules.

```
portfolio/
├── index.html            page shell, SEO meta
├── 404.html
├── robots.txt, sitemap.xml, .nojekyll
├── assets/
│   ├── css/style.css
│   ├── js/data.js        project data
│   ├── js/app.js         app, components, content
│   ├── js/particles.module.js
│   ├── cases/…           case-study images + field video
│   ├── frames/…          hero animation frames
│   └── Sejal_Bankey_Resume.pdf
├── tools/set-url.sh      sets your final URL everywhere
└── .github/workflows/deploy.yml
```

## Run locally

The hero uses an ES module, so open the site through a local server (double-clicking `index.html` will not work):

```bash
python3 -m http.server 3000      # then open http://localhost:3000
# or: npx serve .
```

## Editing content

- Links, email, phone: top of `assets/js/app.js` (`LINKS`, `EMAIL`, `PHONE`). A link left empty (e.g. `Instagram`, `WhatsApp`) is simply not shown.
- Projects and case-study text: `assets/js/data.js` and `assets/js/app.js`.
- Resume: replace `assets/Sejal_Bankey_Resume.pdf` (keep the filename).

## Deploy to GitHub Pages

1. Create a **public** repository named `portfolio` and push this folder to the `main` branch (commands below).
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` publishes on every push to `main`. Watch it under the **Actions** tab.
4. Your site is live at `https://<your-username>.github.io/portfolio/`.
5. Set your real URL in the SEO files: `bash tools/set-url.sh <your-username>` and commit.

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

### Custom domain later

Buy a domain, then in **Settings → Pages → Custom domain** enter it (e.g. `www.your-domain.com`) and tick *Enforce HTTPS*. At your DNS provider add a `CNAME` record `www → <your-username>.github.io` (for an apex domain add the four GitHub Pages `A` records listed in GitHub's docs). Then run `bash tools/set-url.sh <your-username> www.your-domain.com` and commit. This writes the `CNAME` file and updates the canonical and social URLs.

## Credits

Case-study content, text and images are © Sejal Bankey. Some interface components are vanilla-JS ports of MIT-licensed work: [Vengeance UI](https://github.com/Ashutoshx7/VengeanceUI) and [ThreeUI](https://github.com/DINHCHUNG93/threeui); the particle effect follows Bruno Imbrizi's Codrops "Interactive Particles".
