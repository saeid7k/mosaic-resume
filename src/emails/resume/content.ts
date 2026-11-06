import BIO from "@/constants/bio";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

async function resumeEmailContent() {
  let htmlContent = await readFile(
    join(process.cwd(), "src/emails/resume/template.html"),
    "utf-8",
  );

  htmlContent = htmlContent
    .replace(/{{fullname}}/g, BIO.fullname)
    .replace(/{{title}}/g, BIO.title)
    .replace(/{{email}}/g, BIO.email)
    .replace(/{{phone}}/g, BIO.phone);

  return htmlContent;
}

export default resumeEmailContent;