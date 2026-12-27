# Jawaria Azhar · Portfolio

My personal portfolio website: a single-page static site in plain HTML, CSS and JavaScript. It has no build step.

## Run locally
Open `index.html` in a browser, or serve the folder:
```bash
npx serve .
```

## Add your pictures
Save these files with these exact names. Each one appears on the site automatically. Until a file is added, the site shows its built-in illustration.

| File | Where it shows |
|---|---|
| `assets/img/jawaria.png` | Your photo in the home section (square or portrait works best) |
| `assets/img/projects/ielts-1.png` | Main IELTS Speaking Lab screenshot (inside the browser frame) |
| `assets/img/projects/ielts-2.png` … `ielts-4.png` | Extra IELTS screenshots shown as thumbnails (optional) |
| `assets/img/projects/fitness-1.png` … `fitness-3.png` | Fitness app phone screens |
| `assets/img/projects/fitness-admin.png` | Fitness admin panel screenshot, wide (optional) |
| `assets/img/projects/pos-en-1.jpg` … `pos-en-3.jpg` | Sufrivo POS screenshots, English |
| `assets/img/projects/pos-ar-1.jpg` … `pos-ar-3.jpg` | Sufrivo POS screenshots, Arabic (shown when a visitor picks عربي) |

Visitors can click any screenshot to open it full size.

## Deploy for free
- **Vercel:** import this GitHub repo at vercel.com/new. No settings are needed.
- **GitHub Pages:** open repo Settings → Pages, then choose to deploy from the `main` branch, root folder.

## Structure
```
index.html        page content
css/style.css     design (light and dark theme)
js/main.js        animations, filters, image loading, live GitHub data
assets/           CV PDF and images
```
