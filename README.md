# MetaScan

A lightweight browser-based tool for extracting and inspecting EXIF metadata from images. Upload a local file or paste a remote URL to instantly view all embedded metadata — camera settings, GPS coordinates, timestamps, and more — without sending any data to a server.

## Features

- **Local file upload** — drag-and-drop or select any image from disk
- **Remote URL support** — fetch and parse images directly from a URL
- **Full EXIF extraction** — surfaces all available metadata tags, sorted alphabetically
- **Image preview** — renders a preview alongside the extracted data
- **Client-side only** — all processing happens in the browser; no data leaves your machine

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [ExifReader](https://github.com/mattiasw/ExifReader)

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

1. **Local image** — click the upload area and select a file, or drag one onto it
2. **Remote image** — paste a direct image URL into the URL input and press enter
3. Metadata tags appear in the table below the preview; scroll to explore all fields

> **Note:** Remote URLs are subject to the hosting server's CORS policy. If a fetch fails, try downloading the image locally and uploading it instead.

## Build

```bash
npm run build
```

Output is written to `dist/`.
