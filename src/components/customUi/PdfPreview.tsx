"use client";

import { useElementSizes } from "@/hooks/useElementSizes";
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

function PdfPreview({ url }: { url: string }) {
  const [pageCount, setPageCount] = useState(0);
  const [containerRef, , width] = useElementSizes<HTMLDivElement>();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-auto pb-4">
        <div ref={containerRef}>
          <Document
            file={url}
            onLoadSuccess={({ numPages }) => setPageCount(numPages)}
            loading="Loading resume..."
            error="Failed to display resume. Open it in a new tab instead."
            className="flex flex-col gap-1"
            externalLinkTarget="_blank"
            externalLinkRel="noopener noreferrer"
          >
            {width && Array.from({ length: pageCount }, (_, index) => (
              <Page
                key={index + 1}
                pageNumber={index + 1}
                width={width}
                loading="Loading page..."
                error="Failed to display this page."
              />
            ))}
          </Document>
        </div>
      </div>
    </div>
  );
}

export default PdfPreview;
