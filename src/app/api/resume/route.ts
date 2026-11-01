import BIO from "@/constants/bio";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function GET() {
  const resume = await readFile(
    join(process.cwd(), "src/app/assets/documents/resume.pdf"),
  );

  const fileName = `Resume - ${BIO.fullname}.pdf`

  return new Response(new Uint8Array(resume), {
    headers: {
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Content-Type": "application/pdf",
    },
  });
}
