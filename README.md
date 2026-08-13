# divide-multiply-precision
An instrument panel that proves division and multiplication can be true inverses — no floating point drift. Pure HTML/CSS/JS, no dependencies.
# ⟲ Precision Loop

**A small instrument that proves division and multiplication can be true inverses — no floating point drift.**

100 ÷ 3 = 33.3. Multiply that back by 3 and you get 99.9, not 100. The gap isn't a bug in your code — it's rounding, quietly eating precision the moment you reuse a *displayed* number instead of the *stored* one. Precision Loop makes that gap visible, then closes it.

![Precision Loop preview](preview.png)

## 🔗 Live Demo

[**precision-loop live →**](https://your-username.github.io/precision-loop/)
*(replace with your actual GitHub Pages link once deployed)*

## 💡 The Idea

| Path | What happens | Result for 100 ÷ 3 → × 3 |
|---|---|---|
| **Displayed path** (the common bug) | Round the result for display, then reuse that rounded value in the next calculation | `99.9` — off by `0.1` |
| **Full-precision path** (the fix) | Keep the exact value alive under the hood; only round it for what the *human* sees | `100.0000000000` — exact |

The screen shows `33.3` because that's what a person needs to read. The variable underneath still holds `33.333333333333336` — nothing was thrown away. Multiply *that*, not the label on screen, and the loop closes.

## ✨ Features

- **Live circuit diagram** — watch a pulse travel through A → ÷B → ×B → A′ in real time
- **Drift meter** — a gauge needle that visualizes exactly how far a rounded calculation strays from the original number
- **Side-by-side comparison** — the "wrong way" (rounded path) vs. the "right way" (full-precision path), with the difference (Δ) shown for both
- **Preset examples** — 100/3, 10/7, 1/3 for instant demonstration
- Fully responsive — works down to small phone screens
- Zero dependencies, zero build step — just HTML, CSS, and vanilla JavaScript
- Accessible — visible keyboard focus states, respects `prefers-reduced-motion`

## 🛠️ Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, CSS Grid, SVG-driven gauge animation
- **Vanilla JavaScript** — no frameworks, no build tools, no npm install
- **Fonts** — [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (display), [Inter](https://fonts.google.com/specimen/Inter) (body), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (data)

## 🚀 Running Locally

No build step needed — it's plain static files.

```bash
git clone https://github.com/your-username/precision-loop.git
cd precision-loop
```

Then just open `index.html` in your browser, or serve it locally:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve
```

## 📂 Project Structure

```
precision-loop/
├── index.html      # Structure & content
├── style.css        # Design system (tokens, layout, animations)
├── script.js         # Calculation logic + UI interactions
└── README.md
```

## 🌐 Deploying to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, select your branch (usually `main`) and root folder
4. Your live link will appear at `https://your-username.github.io/precision-loop/`

## 📄 License

MIT — free to use, modify, and learn from.

---

*Built as a small exploration of floating-point precision and how to design around it, rather than hide it.*
