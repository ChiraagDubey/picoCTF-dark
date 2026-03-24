# picoCTF Dark Mode Themes 🎨

A set of custom dark themes for the [picoCTF](https://picoctf.org/) learning platform. Designed to reduce eye strain while preserving the original difficulty badges and providing a sleek, modern look.

## ✨ Features

- **Three distinct color schemes**:
  - **Midnight** – jet black background, purple accents (classic)
  - **Ash** – soft grey-black base, cool blue accents
  - **Crimson** – dark charcoal base, red/crimson accents
- Preserves original difficulty badge colors (or remaps them if desired)
- Responsive design – works on all pages (picoGym, challenges, classrooms, etc.)
- Minimal impact on SVGs and interactive elements
- Easy to install and switch between themes

## 🚀 Installation

### Option 1: Stylus (recommended)

1. Install the [Stylus](https://add0n.com/stylus.html) browser extension for [Chrome](https://chrome.google.com/webstore/detail/stylus/clngdbkpkpeebahjckkjfobafhncgmne) or [Firefox](https://addons.mozilla.org/en-US/firefox/addon/styl-us/).
2. Click the Stylus icon and choose **Manage** → **Write new style**.
3. Give it a name (e.g., “picoCTF Dark – Midnight”).
4. Copy the content of the corresponding CSS file (`dark.css`, `ash.css`, or `crimson.css`) into the editor.
5. Set the **Applies to** section to `URLs on the domain` and enter `picoctf.org`.
6. Click **Save**.

### Option 2: Manual injection

- Use your browser's developer tools to paste the CSS into the console (temporary).
- Or use a browser extension like Tampermonkey to inject the CSS on page load.

## 🎨 Theme Files

| Theme    | File         | Description                              |
|----------|--------------|------------------------------------------|
| Midnight | `dark.css`   | True black background, purple accents    |
| Ash      | `ash.css`    | Soft grey background, cool blue accents  |
| Crimson  | `crimson.css`| Charcoal background, red/crimson accents |

All themes include:
- Difficulty badge remapping (optional)
- Fixed pagination, tables, modals, and input fields
- SVG inversion to make icons visible
- Enhanced text contrast

## ⚙️ Customization

You can tweak the themes by editing the CSS variables at the top of each file. For example, change `--accent` to your preferred color, or adjust `--text-main` to control text brightness.

```css
:root {
  --bg-page:    #000000;
  --bg-card:    #111115;
  --text-main:  #f0f0f5;
  --accent:     #7c7fe6;
  /* ... */
}