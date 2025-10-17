## Vigovia Itinerary Builder – PDF Generator

Frontend app to build a multi-day tour plan and export a PDF matching the Figma layout using `html2canvas` + `jsPDF`.

### Tech
- React + TypeScript (Vite)
- Tailwind CSS
- html2canvas + jsPDF (client-side PDF, no backend)

### Getting Started
```bash
npm install
npm run dev
# open the URL shown in the terminal (e.g. http://localhost:5173)
```

### Build/Preview
```bash
npm run build
npm run preview
```

### Usage
1. Fill Trip Overview, Days (add/remove), Hotel, Payments, Inclusions/Exclusions.
2. Review the right-side preview (PDF-ready, A4 width, paginated if long).
3. Click "Get Itinerary" to download the PDF.

### Notes
- Pagination: long content is auto-sliced into multiple A4 pages.
- For sharper output, content is rasterized at high scale.
- Keep all export content inside the element with `id="export-section"`.

### Submission Checklist
- [ ] Push code to a private GitHub repo and share link in your reply.
- [ ] Record a Loom walkthrough (form inputs + PDF export) and attach/share.
- [ ] (Optional) Deploy (e.g., Netlify/Vercel) and include the live link.

### License
Proprietary — for the Vigovia hiring task. Do not publish publicly.
