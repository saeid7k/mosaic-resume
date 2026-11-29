import BIO from "@/constants/bio";
import resumeEmailContent from "@/emails/resume/content";
import { sendEmail } from "@/lib/mailer";
import { rateLimitIp } from "@/lib/rateLimitIP";
import { sendResumeSchema } from "@/lib/validations/sendResume";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function POST(request: Request) {
  const rateLimitResponse = rateLimitIp(request);
  if (rateLimitResponse) return rateLimitResponse;

  const body = await request.json().catch(() => null);
  
  const parsed = sendResumeSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { success: false, error: parsed.error.issues[0]?.message ?? "Invalid email address" },
      { status: 400 },
    );
  }
  const { email } = parsed.data;

  const resumeFileBuffer = await readFile(
    join(process.cwd(), "src/app/assets/documents/resume.pdf"),
  );

  const result = await sendEmail({
    to: email,
    fromName: BIO.fullname,
    subject: `Resume - ${BIO.fullname}`,
    htmlContent: await resumeEmailContent(),
    attachments: [
      {
        name: `Resume - ${BIO.fullname}.pdf`,
        content: resumeFileBuffer.toString("base64"),
      },
    ],
  });

  if (!result.ok) {
    return Response.json({ success: false, error: result.message }, { status: result.status });
  }

  return Response.json({ success: true });
}


