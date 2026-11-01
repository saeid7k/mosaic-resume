import axios from "axios";

type DownloadUrlOptions = {
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
};

export function downloadUrl(
  url: string,
  filename?: string,
  options: DownloadUrlOptions = {},
): Promise<void> {
  return axios
    .get<Blob>(url, { responseType: "blob" })
    .then(({ data: file, headers }) => {
      const downloadFilename =
        filename ??
        getFilenameFromContentDisposition(headers["content-disposition"]) ??
        getFilenameFromUrl(url);
      const objectUrl = URL.createObjectURL(file);
      const link = document.createElement("a");

      try {
        link.href = objectUrl;
        link.download = downloadFilename;
        document.body.appendChild(link);
        link.click();
      } finally {
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      }

      options.onSuccess?.();
    })
    .catch((error: unknown) => {
      options.onError?.(error);
      console.error("Unable to download file", error);
    });
}

function getFilenameFromContentDisposition(header?: string): string | undefined {
  const encodedFilename = header?.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  if (encodedFilename) {
    try {
      return decodeURIComponent(encodedFilename.replace(/^"|"$/g, ""));
    } catch {
      return encodedFilename;
    }
  }

  return header?.match(/filename="?([^";]+)"?/i)?.[1];
}

function getFilenameFromUrl(url: string): string {
  const pathname = new URL(url, window.location.href).pathname;
  const filename = pathname.split("/").filter(Boolean).at(-1);
  return filename ? decodeURIComponent(filename) : "download";
}
