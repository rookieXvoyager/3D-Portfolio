# Sohan Dhanki: 3D Portfolio

An interactive portfolio with a 3D study room, rotatable tech models, project case studies and a working contact form.

## Features

- 3D study room, desk scene and six drag-to-rotate tech models, with flat icons on phones and for reduced motion
- Case studies for EcoHaul, candAIdate and NazarIQ with clickable architecture pipelines
- Command palette on `Cmd+K` or `Ctrl+K`
- Three themes: Obsidian, Monochrome and Light Studio
- Education timeline, certifications and coding profiles
- Contact form that sends through Web3Forms, with a Copy Email button

## Stack

- React 19 and Vite 7, in JavaScript
- Tailwind CSS 4
- Three.js with React Three Fiber and drei
- GSAP for scroll animation
- Web3Forms for the contact form

## Local setup

You need Node.js 20.19 or later in the 20 series, or 22.12 or later.

```bash
git clone https://github.com/rookieXvoyager/3D-Portfolio.git
cd 3D-Portfolio
cp .env.example .env.local
npm install
npm run dev
```

The site runs at http://localhost:5173.

To make the contact form send, get an access key from [Web3Forms](https://web3forms.com), add it to `.env.local`, and restart the dev server:

```
VITE_WEB3FORMS_ACCESS_KEY=your-key
```

`.env.local` is ignored by Git. Vite puts every `VITE_` value into the public site, so never store a secret in one.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run lint` | Run ESLint |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built site locally |

## Updating content

- **Text, projects, skills and links:** edit `src/constants/index.js`.
- **Project screenshots:** put one image per project in `src/assets/projects/`, named after the project's `id`: `ecohaul`, `candaidate` or `nazariq`. PNG, JPG and WebP work. Delete the old file if the extension changes. A project with no screenshot shows its pipeline steps instead.
- **Resume:** replace `public/Sohan_Dhanki_Resume.pdf` and keep the same file name. The file is public, so check its contact details first.
- **3D models, images and the Draco decoder:** browsers cache `public/models/`, `public/images/` and `public/draco/` for a year. When you change a model or image, give it a new file name and update the reference, or returning visitors will keep seeing the old one. If you upgrade the decoder, rename its folder and update `src/lib/useModel.js`.

## Deployment

Set `VITE_WEB3FORMS_ACCESS_KEY` on each host. It is read at build time, so redeploy after changing it.

### Vercel

Settings are in `vercel.json`.

1. In Vercel, choose **Add New > Project** and import this repository.
2. Add `VITE_WEB3FORMS_ACCESS_KEY` for Production and Preview.
3. Deploy. The production site builds from `master`; other branches get preview links.

### Render

Settings are in `render.yaml`.

1. In Render, choose **New > Blueprint** and connect this repository.
2. Choose the branch to deploy. It must contain `render.yaml`.
3. Enter `VITE_WEB3FORMS_ACCESS_KEY` when asked, then choose **Deploy Blueprint**.

### Check a new deployment

- The page and all 3D models load.
- A made-up address such as `/test` opens the portfolio.
- The resume opens.
- The contact form delivers a message.

### Azure (until cutover)

Pushes to `master` still deploy to Azure Static Web Apps. Once Vercel and Render are verified, delete `.github/workflows/azure-static-web-apps-gray-meadow-04ee71c10.yml`.

## Credits

3D model components were generated with [gltfjsx](https://github.com/pmndrs/gltfjsx).
