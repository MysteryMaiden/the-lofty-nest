// Escape user-supplied text before it is interpolated into the HTML email body.
// Prevents HTML/markup injection into Erica's inbox.
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Render a multi-line user string as escaped HTML with <br> for newlines.
export function escapeMultiline(input: string): string {
  return escapeHtml(input).replace(/\r?\n/g, "<br>");
}
