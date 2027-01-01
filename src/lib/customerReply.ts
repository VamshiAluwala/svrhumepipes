import { site, telLink } from "./site";

// The automatic thank-you email. Table layout and inline styles, because Gmail and Outlook need them.
const BLUE = "#006cc0";
const INK = "#0c1830";
const GREY = "#4a5669";

const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi SVR Hume Pipes, I sent an enquiry on your website.")}`;
const phone = site.phoneDisplay.replace("+91 ", "");
const address = `${site.address.street}, ${site.address.locality}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

const asks = ["Pipe size and class (NP2, NP3 or NP4)", "Number of pipes or total length", "Delivery place in Telangana", "When you need the pipes"];

/** Letters only and short: a form name must never carry a link or advert to someone else's inbox. */
export function greeting(name: string) {
  const ok = /^[\p{L}\p{M}][\p{L}\p{M} .']{0,39}$/u.test(name) && !/\.\S{2,}/.test(name);
  return ok ? `Dear ${name},` : "Hello,";
}

export function renderReplyHtml(name: string) {
  const font = "font-family:Arial,Helvetica,sans-serif";
  const button = (href: string, label: string, bg: string, color: string) =>
    `<a href="${href}" style="display:inline-block;margin:0 8px 10px 0;padding:14px 24px;background:${bg};color:${color};${font};font-size:16px;font-weight:bold;text-decoration:none;border-radius:6px">${label}</a>`;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>We received your enquiry</title></head>
<body style="margin:0;padding:0;background:#f3f6f9">
<div style="display:none;max-height:0;overflow:hidden">Thank you for contacting SVR Hume Pipes. Our team will contact you with a quotation.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f6f9"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:10px;border-top:5px solid ${BLUE}">
<tr><td style="padding:24px 28px 0"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td><img src="${site.url}/images/logo.png" width="56" height="56" alt="SVR" style="display:block"></td>
<td style="padding-left:14px;${font};color:${INK}"><div style="font-size:18px;font-weight:bold;line-height:24px">Sri Venkateshwara Hume Pipes</div><div style="font-size:14px;line-height:20px;color:${GREY}">RCC hume pipe manufacturer, Hyderabad</div></td>
</tr></table></td></tr>
<tr><td style="padding:28px 28px 0;${font};color:${INK};font-size:16px;line-height:25px">
<h1 style="margin:0 0 16px;font-size:24px;line-height:31px">We received your enquiry</h1>
<p style="margin:0 0 14px">${greeting(name)}</p>
<p style="margin:0 0 14px">Thank you for contacting SVR Hume Pipes. Our team will contact you within 24 working hours with a quotation.</p>
<p style="margin:0 0 22px">If it is urgent, please call or WhatsApp us. We are open 24 hours.</p>
${button(telLink, `Call ${phone}`, BLUE, "#ffffff")}${button(wa, "WhatsApp us", "#25d366", "#062b14")}
</td></tr>
<tr><td style="padding:14px 28px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e6f0f8;border-radius:8px"><tr><td style="padding:18px 20px;${font};color:${INK};font-size:15px;line-height:24px">
<strong>To get your price faster, reply with:</strong>
<ul style="margin:8px 0 0;padding-left:20px">${asks.map((a) => `<li>${a}</li>`).join("")}</ul>
</td></tr></table></td></tr>
<tr><td style="padding:24px 28px 28px;${font};color:${INK};font-size:16px;line-height:25px">Regards,<br><strong>${site.name} team</strong></td></tr>
<tr><td style="padding:18px 28px 22px;border-top:1px solid #d3dde6;${font};color:${GREY};font-size:13px;line-height:20px">
${address}<br><a href="${site.address.mapUrl}" style="color:${BLUE}">Open in Google Maps</a> &nbsp;|&nbsp; <a href="${site.url}" style="color:${BLUE}">${site.domain}</a><br>${site.serviceNote}<br><br>You got this email because this address was entered in the enquiry form on ${site.domain}. If it was not you, please ignore it.
</td></tr></table>
</td></tr></table></body></html>`;
}

export function renderReplyText(name: string) {
  return `${greeting(name)}

Thank you for contacting SVR Hume Pipes. We received your enquiry. Our team will contact you within 24 working hours with a quotation.

If it is urgent, call ${phone} or WhatsApp ${site.whatsappDisplay.replace("+91 ", "")}. We are open 24 hours.

To get your price faster, reply with:
${asks.map((a) => `- ${a}`).join("\n")}

Regards,
${site.name} team
${address}
${site.url}
${site.serviceNote}

You got this email because this address was entered in the enquiry form on ${site.domain}. If it was not you, please ignore it.`;
}
