import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function exportSectionToPdf(sectionId: string, filename = 'itinerary.pdf') {
	const element = document.getElementById(sectionId);
	if (!element) return;

	const canvas = await html2canvas(element, { scale: 2, useCORS: true });
	const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

	const pdfWidthMm = pdf.internal.pageSize.getWidth();
	const pdfHeightMm = pdf.internal.pageSize.getHeight();

	// Total rendered height when scaled to page width (in mm)
	const renderedHeightMm = (canvas.height * pdfWidthMm) / canvas.width;

	// Compute how many px fit into one PDF page height
	const pxPerMm = canvas.height / renderedHeightMm; // px per mm at the chosen scale
	const pageHeightPx = Math.floor(pxPerMm * pdfHeightMm);

	let currentPage = 0;
	let remainingHeightPx = canvas.height;

	// Reusable function to slice a portion of the original canvas
	const sliceCanvas = (source: HTMLCanvasElement, startY: number, sliceHeight: number) => {
		const slice = document.createElement('canvas');
		slice.width = source.width;
		slice.height = sliceHeight;
		const ctx = slice.getContext('2d');
		if (ctx) {
			ctx.drawImage(
				source,
				0,
				startY,
				source.width,
				sliceHeight,
				0,
				0,
				source.width,
				sliceHeight
			);
		}
		return slice;
	};

	while (remainingHeightPx > 0) {
		const startY = currentPage * pageHeightPx;
		const sliceHeight = Math.min(pageHeightPx, canvas.height - startY);
		const pageCanvas = sliceCanvas(canvas, startY, sliceHeight);
		const imgData = pageCanvas.toDataURL('image/png');

		// Height to render this slice on PDF in mm, preserving aspect ratio
		const pageHeightMm = (sliceHeight * pdfWidthMm) / canvas.width;

		if (currentPage > 0) pdf.addPage();
		pdf.addImage(imgData, 'PNG', 0, 0, pdfWidthMm, pageHeightMm);

		remainingHeightPx -= sliceHeight;
		currentPage += 1;
	}

	pdf.save(filename);
}


