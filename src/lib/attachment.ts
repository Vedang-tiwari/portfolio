import type { PortfolioItem } from "./portfolio";

/**
 * Opens an attached base64 file in a new browser tab via Blob URL so PDFs
 * and images preview reliably across browsers.
 */
export function openAttachmentPreview(attachment: NonNullable<PortfolioItem["attachment"]>) {
  try {
    const dataUrl = attachment.dataUrl;
    const [header, base64Data] = dataUrl.split(",");
    if (!header || !base64Data) return;
    const mimeMatch = header.match(/:(.*?);/);
    if (!mimeMatch || !mimeMatch[1]) return;
    const mime = mimeMatch[1];
    const bstr = atob(base64Data);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    const blob = new Blob([u8arr], { type: mime });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  } catch (err) {
    console.error("Failed to preview attachment", err);
  }
}
