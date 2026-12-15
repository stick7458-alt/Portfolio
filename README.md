# Ahmad Iqbal | Software Engineering Portfolio

A responsive, accessible personal portfolio built with **HTML, CSS and JavaScript** and Bootstrap 5 (loaded from a CDN). No build step. It showcases my skills, semester projects and contact details as a Software Engineering student at UET Taxila.

**Live site:** https://stick7458-alt.github.io/Portfolio/

---

## Features

- **Responsive layout** using CSS Grid and Flexbox, with a collapsible mobile menu
- **Dark / light theme** toggle that remembers your choice between visits (and respects your system preference on first load)
- **Active section highlight**: the navbar link for the section in view (About, Skills, Projects, Contact) is highlighted as you scroll
- **Justified text** with automatic hyphenation for a clean, even look
- **Typing effect** in the hero section (disabled automatically for users who prefer reduced motion)
- **Skill cards** with hover effects, brand-coloured icons and proficiency bars
- **Project filter** to switch between *All*, *SCD & DBMS* and *DSA* projects
- **Project media**: a video demo for Bazar and a screenshot for PhoneBook (click the screenshot to open it full size)
- **Contact form** with live validation; on submit it opens your email app with the message pre-filled
- **Resume**: view in a new tab or download as PDF
- **Graceful fallbacks**: missing images show a placeholder and missing videos show a short note instead of a broken layout
- **Accessibility**: semantic HTML, ARIA labels, visible focus outlines and `prefers-reduced-motion` support

## Sections

| Section | Description |
|---|---|
| Hero | Introduction, typing animation and call-to-action buttons |
| About | Bio, education table and freelance rates |
| Skills | C++, Java, HTML5, CSS3, JavaScript, React, Git & GitHub |
| Projects | Bazar (SCD + DBMS) and PhoneBook (DSA) |
| Quick facts | Location, university, CGPA and availability |
| Contact | Email, phone, GitHub link and message form |

## Tech Stack

- **HTML5**: semantic structure
- **CSS3**: custom properties, Grid, Flexbox, media queries, transitions
- **JavaScript (ES6)**: DOM scripting, `localStorage`, form validation
- **[Bootstrap 5.3.3](https://getbootstrap.com/)**: layout, components and theming (`data-bs-theme`), loaded from jsDelivr
- **[Font Awesome 6.5.1](https://fontawesome.com/)**: icons, loaded from cdnjs

## Project Structure

```
Portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── images/
│   ├── profile.jpeg
│   ├── bazar.png
│   └── phonebook.png
├── videos/
│   └── bazar-demo.mp4
└── docs/
    └── Ahmad_Iqbal_Resume.pdf
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/stick7458-alt/Portfolio.git
cd Portfolio
```

### 2. Check the media files

The code expects these exact file names:

| Required path | Purpose |
|---|---|
| `images/profile.jpeg` | Profile photo (header and hero) |
| `images/bazar.png` | Bazar video poster |
| `images/phonebook.png` | PhoneBook screenshot |
| `videos/bazar-demo.mp4` | Bazar demo video |
| `docs/Ahmad_Iqbal_Resume.pdf` | Resume |

> If a file is missing, the site still loads and shows a placeholder where the image should be.

### 3. Run locally

Open `index.html` in any modern browser, or serve the folder:

```bash
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000`.

## Customization

- **Colours**: edit the CSS variables at the top of `style.css` (`--navy`, `--teal`, `--amber`, and the `[data-bs-theme="dark"]` overrides).
- **Typing phrases**: change the `phrases` array in `script.js`.
- **Skills**: copy a `.col-sm-6.col-lg-4` skill card block in `index.html` and change the title, description and progress-bar width.
- **Projects**: copy a `<div class="col-md-6 project">` block and set its `data-category` to `database`, `dsa`, or a new category with a matching filter button.
- **Contact email**: update the `mailto:` links in `index.html` and `script.js`.

## Deployment (GitHub Pages)

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then click **Save**.
4. Your site will be live within a minute or two at the link above.

## Browser Support

Works in current versions of Chrome, Edge, Firefox and Safari.

## Notes

- The contact form is front-end only. It validates input, then opens the visitor's email client via `mailto:`. No data is sent to a server.
- Theme preference is stored in `localStorage`. If storage is blocked, the theme simply resets on each visit.

## Contact

**Ahmad Iqbal**
Software Engineering, UET Taxila
Email: [itxahmad44@gmail.com](mailto:itxahmad44@gmail.com)
GitHub: [@ahmadiqbal47](https://github.com/ahmadiqbal47)

## License

© 2026 Ahmad Iqbal. All rights reserved. Please don't copy my personal content (text, photos, projects, resume). Feel free to take inspiration from the structure and code.
