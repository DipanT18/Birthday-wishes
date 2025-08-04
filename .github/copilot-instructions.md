# Copilot Instructions for Birthday Wishes Project

## Project Overview
- This is a static, interactive birthday greeting web app.
- Main files: `index.html`, `CSS/styles.css`, `Function/script.js` (if present), and images in `Assets/`.
- The app features a "cannon" animation, surprise effects, and interactive UI elements for birthday wishes.

## Architecture & Structure
- All UI is rendered in `index.html` using standard HTML elements.
- Styles are managed in `CSS/styles.css`.
- Images and assets are stored in `Assets/` and subfolders (e.g., `Assets/Images/`).
- JavaScript for interactivity should be placed in `Function/script.js`.
- The cannon is composed of two layered images (`cannonBase`, `cannonTop`) for animation effects.

## Key Patterns & Conventions
- Use semantic HTML for new UI sections.
- Use BEM-like or descriptive class names for new CSS rules.
- For new interactive features, add event listeners in `Function/script.js` and keep logic modular.
- Keep all asset paths relative and consistent with the folder structure.
- For responsive design, use CSS media queries at the end of `styles.css`.
- When adding new images, prefer PNGs with transparent backgrounds for best visual results.

## Developer Workflows
- No build step: open `index.html` directly in a browser to view changes.
- For debugging, use browser dev tools (F12) to inspect elements and console logs.
- To add new features, update HTML/CSS/JS as needed and reload the browser.

## Examples
- To animate cannon parts, use two absolutely positioned images in a `.cannon-stack` div and animate with CSS/JS.
- For mobile responsiveness, use `@media (max-width: 600px)` queries in CSS.

## Integration Points
- No external build tools or frameworks are used.
- Font Awesome is loaded via CDN in the HTML head for icon support.
- Google Fonts are imported in CSS for typography.

## File Reference
- `index.html`: Main structure and UI.
- `CSS/styles.css`: All styles and responsive rules.
- `Function/script.js`: (If present) All JavaScript for interactivity.
- `Assets/Images/`: All image assets, including cannon parts.

---

If you add new features, follow the existing structure and keep all assets organized. For any new animation or interactivity, prefer modular JS and clear CSS class naming. If you need to update these instructions, keep them concise and project-specific.
