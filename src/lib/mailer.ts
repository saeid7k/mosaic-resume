import axios from "axios";

type EmailAttachment = {
  name: string;
  content: string;
};

type SendEmailParams = {
  to: string;
  subject: string;
  htmlContent: string;
  fromName?: string;
  attachments?: EmailAttachment[];
};

export type SendEmailResult = {
  ok: boolean;
  status: number;
  message: string;
}

export async function sendEmail({
  to,
  subject,
  htmlContent,
  fromName,
  attachments,
}: SendEmailParams): Promise<SendEmailResult> {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;

  if (!apiKey || !senderEmail) {
    return { ok: false, status: 500, message: "Email service is not configured" };
  }

  try {
    await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: { name: fromName, email: senderEmail },
        to: [{ email: to }],
        subject,
        htmlContent,
        attachment: attachments,
      },
      {
        headers: {
          "api-key": apiKey,
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
      },
    );
  } catch (error: any) {
    const status = error?.response?.status || 502;
    const message = error?.response?.data?.message || error?.message || "Failed to send email";
    return { ok: false, status, message };
  }

  return { ok: true, status: 200, message: "Email sent successfully" };
}
