# Sow — Image Tools SaaS

A frontend-only image utility workspace built with Next.js, TypeScript, Tailwind CSS and the browser Canvas API.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## How it works

Images are processed locally in the browser using HTML Canvas. No image-processing API, database, account, or upload server is required. The project includes image compression, resizing, cropping, format conversion, filters, text overlays, watermarking, social presets, metadata inspection UI and more.

## Notes

- This is a frontend-only app; there is no backend or user data storage.
- Very large images are limited by the device/browser's available memory.
- Browser format support varies; WebP and PNG/JPEG are the recommended output formats.
