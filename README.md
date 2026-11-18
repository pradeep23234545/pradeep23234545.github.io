# Pradeep Yedage · Portfolio

Live: **https://pradeep23234545.github.io/**

Personal portfolio built with plain HTML, CSS and JavaScript (no build step), hosted on GitHub Pages.

## Structure
```
index.html                  page layout (hero, about, skills, projects, journey, certificates, contact)
style.css                   styling, dark + light theme
script.js                   rendering, filters, project modal, live GitHub activity
data.js                     ALL content: projects, timeline, certificates  ← edit this
assets/profile.webp|jpg     profile photo
assets/Pradeep-Yedage-Resume.pdf
assets/certificates/        certificate PDFs
```

## Updating
- New project → add an object to `PROJECTS` in `data.js`.
- New certificate → drop the PDF in `assets/certificates/` and add an entry to `CERTS`.
- Commit and push to `main`; GitHub Pages redeploys in about a minute.

## Preview locally
```
python -m http.server 8000
```
then open http://localhost:8000
