# H&Sons Label & Printing Industries

React + Vite website for H&Sons. The production build is generated in `dist/`.

## Local development

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
```

Vite writes the deployable static site to `dist/`.

## Deploy to Hostinger from GitHub

Use Hostinger's **Web App** deployment flow for this Vite project. The separate **Advanced → Git** flow is for PHP/HTML website files and does not run this project's Vite build.

1. In Hostinger hPanel, open **Websites → Create site → Web App** and choose the domain.
2. Select **Import your Git repository**, connect GitHub, then select `mirzaatif89/hsons` and branch `main`.
3. Confirm the build settings:
   - Framework: **Vite**
   - Package manager: **npm**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Root directory: repository root (leave blank/default)
4. Add the environment variable `VITE_ENQUIRY_ENDPOINT` with the actual Formspree endpoint for the enquiry form, for example `https://formspree.io/f/your-form-id`.
5. Deploy. Vite environment variables are included at build time, so redeploy after changing `VITE_ENQUIRY_ENDPOINT`.

The contact form cannot send enquiries until a real endpoint is set. Configure the Formspree form to deliver to `info@hsonslabel.com`; the form also sends `hsonslabel@gmail.com` as its CC field.

For local builds, copy `.env.example` to `.env.local` and replace the placeholder endpoint with your real Formspree endpoint. Do not commit real secrets or endpoint credentials.
