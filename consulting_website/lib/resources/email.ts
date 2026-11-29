import "server-only";
import type { MailPayload } from "./apps-script";

// Access email. Rendered here (not in Apps Script) so the template lives with
// the rest of the resource config and Apps Script stays a generic mailer.
// Inline styles only, single column, readable on mobile.

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderAccessEmail(subject: string, accessUrl: string): MailPayload {
  const link = escape(accessUrl);

  const text = [
    "Thanks for checking out my AI Outside the 9–5 series!",
    "",
    "I put together this free toolkit to help people experience how valuable AI can be outside of their professional lives.",
    "",
    "You can access everything you need to build your own personal AI health assistant here:",
    "",
    accessUrl,
    "",
    "This is your personal access link. Save this email so you can return to the toolkit whenever you need it.",
    "",
    "No coding or technical background is required.",
    "",
    "My hope is that, through building this system, you'll begin identifying other opportunities to leverage AI in your everyday life.",
    "",
    "If you have any questions, feedback, or ideas for future resources, feel free to reply directly to this email. I'd love to hear from you!",
    "",
    "Enjoy!",
    "",
    "Drezdan",
    "Founder | Drezdan Analytics",
    "",
    "You're receiving this because you requested this toolkit at drezdandale.com. I won't add you to any other list without asking.",
  ].join("\n");

  const p = 'style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#26251e;"';
  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f8fafc;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;font-family:Arial,Helvetica,sans-serif;">
<tr><td style="padding:28px 28px 8px;">
<div style="font-size:12px;font-weight:bold;letter-spacing:0.18em;text-transform:uppercase;color:#1f8a65;margin-bottom:16px;">AI Outside the 9–5</div>
<p ${p}>Thanks for checking out my AI Outside the 9–5 series!</p>
<p ${p}>I put together this free toolkit to help people experience how valuable AI can be outside of their professional lives.</p>
<p ${p}>You can access everything you need to build your own personal AI health assistant here:</p>
<p style="margin:24px 0;"><a href="${link}" style="display:inline-block;background:#0f172a;color:#ffffff;text-decoration:none;font-weight:bold;font-size:15px;padding:14px 24px;border-radius:12px;">Open your toolkit</a></p>
<p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:#807d72;word-break:break-all;">Or paste this link into your browser:<br><a href="${link}" style="color:#1f8a65;">${link}</a></p>
<p ${p}>This is your personal access link. Save this email so you can return to the toolkit whenever you need it.</p>
<p ${p}>No coding or technical background is required.</p>
<p ${p}>My hope is that, through building this system, you'll begin identifying other opportunities to leverage AI in your everyday life.</p>
<p ${p}>If you have any questions, feedback, or ideas for future resources, feel free to reply directly to this email. I'd love to hear from you!</p>
<p ${p}>Enjoy!</p>
<p style="margin:0 0 24px;font-size:16px;line-height:1.5;color:#26251e;"><strong>Drezdan</strong><br>Founder | Drezdan Analytics</p>
</td></tr>
<tr><td style="padding:16px 28px 24px;border-top:1px solid #f1f5f9;font-size:12px;line-height:1.5;color:#807d72;">You're receiving this because you requested this toolkit at drezdandale.com. I won't add you to any other list without asking.</td></tr>
</table>
</td></tr></table>
</body></html>`;

  return { subject, html, text };
}
