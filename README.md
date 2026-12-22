# Luensort

 https://adithyan11022006.github.io/LuenSort/

A modern, frontend-only patent marketplace focused on **cleaner cities, waste management, and green technology**. Inventors can list and manage patent ideas while entrepreneurs, startups, and municipalities discover, save, license, or acquire them through a guided 5-step deal workflow.

Built with **pure HTML, CSS, and JavaScript** — zero backend, zero database, zero frameworks, and zero build step.

---

## Features

- **Clean, Responsive Marketplace UI**: Deep navy, pure white, and emerald eco-green palette with `Plus Jakarta Sans` typography, category-matched gradient thumbnails, smooth view transitions, and accessible keyboard navigation.
- **Persistent Browser State**: Accounts, newly added/edited/removed patents, bookmarks, access requests, deals, ownership transfers, and licences are saved in `localStorage` and persist across refreshes (with a one-click **Reset Sample Data** option in the footer).
- **Privacy-First Design**:
  - Contact details stay **hidden until the NDA is accepted**.
  - Sample ID verification warns **"Do not upload a real ID"** and provides a safe built-in SVG specimen ID. Uploaded files and ID numbers are **never** stored, transmitted, or shown on profiles.
  - No payment card inputs are ever collected.
- **Smart Category Suggestions**: When adding or editing a patent, keywords automatically suggest the best category while letting the inventor change it anytime (`Other` is suggested only when nothing else matches).
- **Green Patent Fee Discount**: Standard sales carry a `5%` fee and licences a `2%` royalty for 2 years. Verified green patents automatically cut both fees in half (`2.5%` sale fee / `1%` royalty).
- **Ownership & Seller Levels**:
  - On a **Sale**, the buyer becomes the new holder and the original creator remains credited as **`Invented by`**.
  - On a **Licence**, the patent holder does **not** change.
  - Profiles display `Listed`, `Sold`, `Licensed`, and `Bought` tabs with totals, `Sold` sorting by category and date, and seller tiers: **New (0)**, **Bronze (1–4)**, **Silver (5–9)**, and **Gold (10+)**.
- **Built-in Error & Edge-Case Handling**:
  - Inline field validation that preserves typed values and clears as you type.
  - Empty category state (`"No ideas here yet"` + `"Browse all"`) and no-results filter clearing.
  - Loading spinners that block double clicks.
  - **Report** button that hides suspicious listings for review.
  - Optional **Simulate failure** switch in the footer **Testing Controls** to test failed verification, payment, transfer, and form save recovery (**Retry** / **Cancel and refund**).

---

## Pages

| Route | Page | Highlights |
| --- | --- | --- |
| `#/` | **Home** | Hero search, popular chips, live snapshot, 8 category cards with counts, featured green patents, how it works |
| `#/browse` | **Browse** | Search, category, min/max price, green-tech toggle, sort, visual cards with quick bookmarking |
| `#/patent/:id` | **Patent Details** | Category hero banner, description, uses, fee breakdown, NDA-gated contact details, copy link, request access, report |
| `#/auth` | **Sign In** | Email sign-in plus one-click sample Inventor & Buyer accounts |
| `#/register` | **Register** | 3-step onboarding, all 195 countries, ID type selector, sample ID specimen, simulated verification (`Verified`, `Pending`, `Rejected` with retry) |
| `#/inventor` | **Inventor Dashboard** | Add/edit/remove patents (with delete confirmation), keyword category suggestions, accept/reject requests, active deals |
| `#/buyer` | **Buyer Dashboard** | Saved patents, sent requests, deal progress bars, owned patents count |
| `#/deal/:id` | **Deal Room** | 5-step progress tracker: `NDA → Review → Agreement → Escrow → Transfer` |
| `#/profile/:id` | **Profile** | Verification badge, joined date, seller level progress bar, `Listed / Sold / Licensed / Bought` tabs |
| `#/top-inventors` | **Top Inventors** | Top-3 podium (Gold/Silver/Bronze), full ranked leaderboard, country filter |
| `#/pricing` | **Pricing & Fees** | Inventor (`Free` / `$29/mo`), Buyer (`$49/mo` / `$499/mo`), fee schedule, live slider fee calculator |

---

## Categories

1. `Waste Management and Recycling`
2. `Clean Energy`
3. `Water and Sanitation`
4. `Smart Cities and Transport`
5. `Healthcare`
6. `Agriculture and Food`
7. `Software and AI`
8. `Other` *(starts empty to demonstrate `"No ideas here yet"` + `"Browse all"`)*

---

## Project Structure

```text
.
├── index.html          # Semantic HTML shell, header, footer, modal & toast containers
├── style.css           # Complete responsive design system (CSS custom properties)
├── data.js             # Sample dataset: 10 patents, 5 inventors, 1 buyer, 195 countries, fees & plans
├── app.js              # Hash-routed SPA, UI views, validation, deals, localStorage persistence
├── README.md           # Project documentation
├── CONTRIBUTING.md     # Contribution guidelines
├── LICENSE             # MIT License
├── .gitignore          # Files ignored by Git
└── .nojekyll           # Serves static files cleanly on GitHub Pages
```

---

## Getting Started

### Option 1: Open directly
Simply double-click `index.html` to open it in any modern browser.

### Option 2: Run with a local server
```bash
# Python 3
python -m http.server 8000

# Then open http://127.0.0.1:8000/
```

### Sample Accounts (on Sign In)
- **Inventor (Gold, 11 sold):** Dr. Maya Patel — India (`maya.patel@demo.luensort.example`)
- **Buyer (Active deal & saved items):** Marcus Weber — Germany (`marcus.weber@demo.luensort.example`)
- Additional inventors from Sweden, Nigeria, Japan, and Brazil are also preloaded in `data.js`.

---

## Deploy on GitHub Pages

1. Create a new repository on GitHub (for example, `luensort`).
2. Push this folder's files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Luensort frontend"
   git branch -M main
   git remote add origin https://github.com/<your-username>/luensort.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
5. After about a minute, your site will be live at `https://<your-username>.github.io/luensort/`.

---

## Testing Recovery & Failure States

Scroll to **Testing Controls** in the footer:
- Toggle **Simulate failure** ON to test error handling for sign-in, ID verification (with **Retry**), saving patents (preserving typed text), escrow payments (**Retry** or **Cancel and refund**), and ownership transfers.
- Click **Reset Sample Data** to restore the original 10 patents, sample accounts, requests, and active deal.

---

## Disclaimer

This is a **frontend-only web application**. Authentication, ID verification, NDAs, payments, and escrow are simulated locally inside the browser. Never upload real government ID documents or enter real payment card details.

## License

Released under the [MIT License](LICENSE).
