# google-homepage-clone
Responsive Google homepage clone with animated doodle, search suggestions, language switcher, and voice search.


# Google Homepage Clone – Multi-language & Voice Search

A front-end clone of the Google search homepage with animated doodle, search suggestions, multi-language UI text, and basic voice search using the Web Speech API.

## Features

- Canvas-based animated **Google-style doodle** logo.
- Realistic top navigation (About, Store, Gmail, Images, Apps, Sign in).
- Search box with suggestions dropdown and Enter/Escape handling.
- Buttons: **Google Search** and **I'm Feeling Lucky** opening real Google results.
- Language switcher for major Indian languages (Hindi, Bengali, Telugu, Marathi, Tamil, Gujarati, Kannada, Malayalam, Punjabi).
- Visual language change notification and country label update.
- Voice search overlay using browser’s SpeechRecognition (Chrome recommended).

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- Web Speech API (for voice search)

## Project structure

```text
google-homepage-clone/
├─ index.html        # Main page
├─ style.css         # Styling for layout, search box, overlay, responsiveness
├─ script.js         # Doodle animation, language logic, suggestions, voice search
├─ .gitignore
├─ LICENSE
└─ README.md
```

## How to run

1. Clone the repository:
   ```bash
   git clone https://github.com/goswamibiswarup369-ops/google-homepage-clone.git
   cd google-homepage-clone
   ```
2. Open `index.html` in your browser (double-click or use a local server/VS Code Live Server).

## GitHub Pages deployment

You can host this as a live demo using GitHub Pages:

1. Push the project to GitHub.
2. Go to **Settings → Pages**.
3. Source: **Deploy from a branch**, Branch: `main`, Folder: `/ (root)`.
4. Save, then visit:
   `https://goswamibiswarup369-ops.github.io/google-homepage-clone/`.[web:51][web:54]

## Notes

- Voice search may not work on all browsers; Chrome desktop is recommended.
- This is a learning and portfolio project; it is not affiliated with Google.

## Author

Built by **Biswarup Goswami**.
