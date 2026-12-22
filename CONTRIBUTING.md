# Contributing to Luensort

Thank you for contributing to Luensort! This project is intentionally kept simple and dependency-free using plain HTML, CSS, and JavaScript.

## Guidelines

1. **No frameworks or build steps**: Keep code compatible with opening `index.html` directly over `file://` as well as static hosts like GitHub Pages.
2. **Privacy first**: Never store uploaded ID images, document numbers, or real payment details in `localStorage` or send them externally.
3. **Accessibility**: Use semantic HTML, visible `:focus-visible` states, associated `<label>` elements, and keyboard-friendly modals (`Escape` closes dialogs).
4. **Error handling**: Show inline errors beside invalid inputs without clearing what the user typed.

## Local Workflow

1. Fork and clone the repository.
2. Open `index.html` directly or serve locally with:
   ```bash
   python -m http.server 8000
   ```
3. Test your changes across:
   - Home (`#/`), Browse (`#/browse`), and Patent Details (`#/patent/pat-1`)
   - Registration (`#/register`) including `Pending` and `Rejected` outcomes
   - Inventor & Buyer dashboards (`#/inventor`, `#/buyer`)
   - Deal Room (`#/deal/deal-2001`) with **Simulate failure** toggled ON and OFF
   - Profile tabs (`#/profile/inv-1`), Top Inventors (`#/top-inventors`), and Pricing (`#/pricing`)
   - Mobile viewport (~`390px`–`500px` wide)
4. Open a pull request with a clear description of what changed and screenshots for UI updates.

## Reporting Issues

Please open a GitHub issue with:
- Steps to reproduce
- Expected vs. actual behavior
- Browser and screen size
- Any browser console errors
