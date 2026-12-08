# Lau Ka Hoong — Portfolio

Personal portfolio site built with React + Vite.

## Run it locally

```bash
npm install
npm run dev        # open the URL it prints (usually http://localhost:5173)
```

## Edit the content

Everything (name, links, projects, experience) is in **`src/data.js`**.
Search for `TODO` to find the placeholders to fill in.

- Put your CV in `public/cv.pdf` (the "CV" buttons link to it).
- Styling and colours are in `src/styles.css` (change `--accent` to change the theme colour).

## Deploy (free)

**Vercel or Netlify (easiest):** push this folder to a GitHub repo, then import the repo on
vercel.com or netlify.com. Build command `npm run build`, output folder `dist`.

**GitHub Pages:**

```bash
npm run build
# then push the contents of dist/ to a gh-pages branch, or use the
# "GitHub Pages" action with "Static HTML" and point it at dist/
```
