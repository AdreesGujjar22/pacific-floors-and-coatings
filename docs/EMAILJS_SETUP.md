# EmailJS setup

1. Create an Email Service in EmailJS and note the **Service ID**.
2. Create a Template. Paste `docs/emailjs-template.html` into the HTML editor.
   - Subject: `New Inquiry – {{website_name}} – {{form_name}}`
   - To email: the inbox that should receive inquiries
   - Reply To: `{{reply_to}}` (the customer's email, sent by the form)
3. Copy `.env.example` to `.env` and fill in `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`.
4. On your host (Lovable / Cloudflare / Vercel), add the same variables and redeploy. They are baked in at build time.

Variables sent by the site: `website_name`, `website_domain`, `website_logo`, `form_name`,
`fields` (list of `{label, value}`), `submitted_at`, `reply_to`.
