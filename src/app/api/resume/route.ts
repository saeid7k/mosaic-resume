import BIO from "@/constants/bio";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function GET(request: Request) {
  const resume = await readFile(
    join(process.cwd(), "src/app/assets/documents/resume.pdf"),
  );

  const fileName = `Resume - ${BIO.fullname}.pdf`
  const disposition = new URL(request.url).searchParams.get("inline") == "1"
    ? "inline"
    : "attachment";

  return new Response(new Uint8Array(resume), {
    headers: {
      "Content-Disposition": `${disposition}; filename="${fileName}"`,
      "Content-Type": "application/pdf",
    },
  });
}
