# Contact Form Behaviour & Consultation Handoff

## 1. Purpose

This document describes the verified contact channels, consultation intake form validation, and honest client-side email handoff implemented on `/contact` (`src/app/contact/page.tsx` and `src/components/contact/ConsultationForm.tsx`).

## 2. Verified Contact Channels

All contact channels displayed on the website are sourced directly from `docs/CONTENT_AUDIT.md` and centralized in `src/lib/site-config.ts`:

- **Official Business Email:** `ceo@pinnaclebd.ltd` (`mailto:ceo@pinnaclebd.ltd`)
- **United States Phone:** `+1 516 201 9703` (`tel:+15162019703`)
- **Bangladesh Phone & WhatsApp:** `+880 1323 229966` (`tel:+8801323229966`, `https://wa.me/8801323229966`)
- **US Office Address:** `2346 William St, Cheektowaga, NY 14206, USA`
- **Bangladesh Office Address:** `Khorshed Tower, 3rd Floor, Choto Bongram, Rajshahi 6201, Bangladesh`
- **Response Expectation:** *"Fastest reply on WhatsApp. Typically replies within one business day."*

### Explicit Omissions

- No office opening hours are published because none were supplied in the source materials.
- No walk-in consultation claims are made.
- No social media profile links are invented.
- No Privacy Policy or Terms of Service pages are linked as operational routes.

## 3. Form Fields & Validation Rules

The consultation form (`ConsultationForm.tsx`) collects six fields with client-side validation (`noValidate` with custom accessible error messages):

1. **Full name** (`required`, trimmed min 2 chars, max 100 chars)
2. **Email address** (`required`, max 150 chars, standard email syntax regex)
3. **Phone number** (`optional`, max 30 chars, phone character sanity check when provided)
4. **Preferred marketplace** (`required` select: `Amazon FBA`, `Walmart`, `eBay`, `TikTok Shop`, `Multiple marketplaces`, `Not sure yet`)
5. **Type of inquiry** (`required` select: `General consultation`, `Marketplace management`, `Existing store management`, `Business partnership`, `Other`)
6. **Message** (`required`, trimmed min 10 chars, max 2000 chars, live character counter)

## 4. Honest Email Handoff & Clipboard Fallback

Because this demonstration has no authorized SMTP server, Resend API key, or backend form-processing endpoint:

1. The primary submit button is labeled **Prepare inquiry** (never "Send" or "Message Sent").
2. Submitting a valid form formats a plain-text email subject and body, opens a `mailto:ceo@pinnaclebd.ltd?subject=...&body=...` link via a hidden anchor trigger, and displays an explicit status panel stating:
   - The visitor's default email client has been prompted to open.
   - **Nothing has been sent automatically** — the visitor must review and send the message from their email application.
3. A **Copy inquiry** button validates the form and copies the formatted `To / Subject / Body` text to the clipboard (`navigator.clipboard.writeText` with a `textarea` fallback) so visitors using webmail without a desktop mail handler can paste and send manually.
4. No inquiry data is written to `localStorage`, `sessionStorage`, cookies, or any third-party endpoint.

## 5. Requirements for Future Production Email Integration

If Pinnacle BD upgrades `/contact` to server-side delivery in a later phase, the following will be required:

1. A dedicated Next.js Route Handler or Server Action backed by an authorized transactional email provider (such as Resend or authenticated SMTP) with credentials stored only in server environment variables.
2. SPF, DKIM, and DMARC records configured for `pinnaclebd.ltd`.
3. Server-side schema validation, rate limiting, and bot/spam protection (such as Turnstile or honeypot + rate limiting).
4. A published Privacy Policy explaining how submitted inquiry data is processed and retained.
