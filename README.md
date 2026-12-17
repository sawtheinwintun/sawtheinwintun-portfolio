# Saw Thein Win Tun

UI/UX design portfolio featuring mobile apps, websites and case studies. The site uses static HTML, CSS and JavaScript. It has no build step or runtime dependencies.

## Run locally

Run `python3 -m http.server 3000 --directory dist --bind 127.0.0.1` from the repository root. Open [the portfolio](http://127.0.0.1:3000/) or [the CV](http://127.0.0.1:3000/cv/).

## Update the portfolio

- Edit the bio and experience in `dist/index.html`.
- Edit project entries in `dist/projects.js`. The first four appear on the home page before expanding the gallery.
- Store project screenshots in `dist/assets/images/`.
- Keep the PDF files in `dist/` and `dist/cv/` identical. Update the A4 preview, reading view and download URLs when replacing the CV.

## Deploy

Import the repository on Vercel using its root directory. The included configuration serves `dist/` directly. The production branch is `main`.
