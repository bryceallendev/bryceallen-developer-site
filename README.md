# Bryce Allen — Professional Portfolio

A responsive, single-page portfolio presenting two complementary professional tracks:

- **Software Engineering:** application development, web technologies, database systems, automation, and human-centered tools.
- **Data Analytics:** data preparation, exploratory analysis, statistical modeling, and reporting/visualization.

## Technology

- [Bootstrap 5.3.3](https://getbootstrap.com/) for responsive layout and components
- [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) for interface icons
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) for typography
- Custom styles in `css/portfolio.css`
- Small page enhancements in `js/portfolio.js`

Bootstrap, Bootstrap Icons, and Google Fonts are loaded from their public CDNs. This is a static site and has no npm dependencies or local CSS build step.

## Project structure

```text
.
├── assets/
│   └── resumes/
├── css/
│   └── portfolio.css
├── images/
│   └── bryce-dev-portrait.jpg
├── js/
│   └── portfolio.js
├── CNAME
├── index.html
└── README.md
```

The repository also retains `dmca-validation.html` for domain/content validation and `LICENSE-STARTBOOTSTRAP.txt` for the adapted template's required attribution and license.

## Local preview

From the repository root, run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000 in a browser. An internet connection is needed to load the CDN-hosted styles, icons, and fonts.

## Content notes

- The two resumes in `assets/resumes/` are portfolio drafts. Review them before using them for a specific application.
- The Killer Instinct Tracker is intentionally not presented as a detailed public case study yet; that project needs its planned launch and a separate sensitive-data review first.
- Messiah University experience is described at a high level. Add further examples only when they can be documented and shared appropriately.

## Attribution

The page structure and visual direction are adapted from [Start Bootstrap Personal](https://startbootstrap.com/theme/personal), released under the MIT License. See [LICENSE-STARTBOOTSTRAP.txt](LICENSE-STARTBOOTSTRAP.txt). The original template is maintained at https://github.com/StartBootstrap/startbootstrap-personal.

## Deployment

This branch is a proposed redesign and cleanup only. It does not change the default branch, GitHub Pages publishing settings, or publish the site to `bryceallen.dev`.
