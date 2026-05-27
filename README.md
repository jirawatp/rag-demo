# 🧠 RAG, explained playfully

An interactive, beginner-friendly web page that explains **Retrieval-Augmented
Generation (RAG)** — what it is, how it works, why it's useful — and includes a
**live retrieval demo that runs entirely in your browser**. Bilingual: English
and ไทย (toggle in the top-right).

No frameworks, no build step, no servers, no API keys — just static
`HTML/CSS/JS`, so it deploys anywhere.

## ✨ What's inside

- **What / Why / How** — the R·A·G breakdown, the problems RAG fixes, and an
  interactive 8-step pipeline (tap each step).
- **Embedding map** — an interactive 2-D illustration of how similar meanings
  cluster together.
- **Live demo** — ask questions about a fictional product ("Bloom") and watch a
  real retrieve → augment → generate flow, with a *without RAG* vs *with RAG*
  comparison. Retrieval uses in-browser TF-IDF + cosine similarity (English
  words; Thai via character bigrams).
- **Compare** — RAG vs plain LLM vs fine-tuning, and common use cases.

## 🛠 Run locally

It's just static files, so any static server works:

```bash
# Python (no install needed on most machines)
python3 -m http.server 8000
# then open http://localhost:8000
```

Or simply open `index.html` in a browser.

## 🚀 Deploy to GitHub Pages

This repo ships with a GitHub Actions workflow (`.github/workflows/deploy.yml`)
that publishes the site automatically.

1. Push this branch to GitHub.
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Re-run the "Deploy to GitHub Pages" workflow (or push a commit). Your site
   appears at `https://<your-username>.github.io/rag-demo/`.

**Fallback — deploy from a branch (no Actions):** in **Settings → Pages**, set
**Source = Deploy from a branch**, pick this branch and the `/ (root)` folder,
then save. (The `.nojekyll` file makes sure Pages serves the files as-is.)

> Note: GitHub Pages needs to be enabled in repository settings the first time;
> a workflow alone can't flip that switch for you.

## ✏️ Customise

All copy and data live in **`js/content.js`** (UI strings, the pipeline steps,
the knowledge base, suggested questions, the comparison table, etc.), with
`en` and `th` fields side by side. Edit there to change wording, swap in your
own knowledge base, or add languages.

- `js/rag.js` — the retrieval engine (tokeniser, TF-IDF, cosine similarity).
- `js/app.js` — rendering, the language toggle, and the demo animation.
- `css/style.css` — the playful theme (colours, fonts, layout).

## 📄 License & disclaimer

Educational use. "Bloom" is a fictional product invented purely for the demo.
