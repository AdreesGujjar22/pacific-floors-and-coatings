import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { services, site } from "@/lib/site";
import { EmailNotConfiguredError, sendInquiry } from "@/lib/emailjs";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function QuoteForm({
  heading = "Reach out for a Free Quote!",
  formName = "Free Quote Form",
}: {
  heading?: string;
  formName?: string;
}) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot: real visitors never fill this hidden field.
    if (String(data.get("website") ?? "").trim()) {
      setSent(true);
      return;
    }
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const serviceValue = get("service");
    const serviceTitle = services.find((s) => s.slug === serviceValue)?.title ?? (serviceValue === "other" ? "Something else" : "");

    setSending(true);
    try {
      await sendInquiry(
        formName,
        [
          { label: "Name", value: get("name") },
          { label: "Phone", value: get("phone") },
          { label: "Email", value: get("email") },
          { label: "Service type", value: serviceTitle },
          { label: "Page", value: typeof window !== "undefined" ? window.location.href : "" },
        ],
        get("email"),
      );
      toast.success("Thanks! Your request was sent.", {
        description: "We usually reply within one business day.",
      });
      form.reset();
      setSent(true);
    } catch (error) {
      console.error("Inquiry email failed:", error);
      toast.error(
        error instanceof EmailNotConfiguredError
          ? "The form is not set up yet. Please call us instead."
          : "Sorry, your request could not be sent.",
        { description: `Please try again, or call us at ${site.phone}.` },
      );
    } finally {
      setSending(false);
    }
  }

  const field =
    "w-full rounded-full border border-slate-300 bg-white px-4 py-3 text-xs text-slate-900 placeholder:text-slate-500 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 transition-colors";

  return (
    <div className="panel border-border bg-gradient-to-br from-[#fffdf8] to-[#f0eadc] p-5 text-slate-900 shadow-[0_22px_60px_-20px_rgba(0,0,0,0.85)] sm:p-7">
      <h2 className="text-xl font-black tracking-tight text-[#302355]">{heading}</h2>
      {sent ? (
        <div className="mt-4 rounded-xl border border-border bg-primary/10 p-4">
          <p className="text-sm font-medium text-slate-900">
            Thanks! Your request was sent.
          </p>
          <p className="mt-2 text-xs text-slate-600">
            We usually reply within one business day.
          </p>
        </div>
      ) : (
        <form className="relative mt-5 grid gap-x-3 gap-y-4 sm:grid-cols-2" onSubmit={onSubmit}>
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="qf-website">Leave this field empty</label>
            <input id="qf-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div>
            <label className="eyebrow" htmlFor="qf-name">Name</label>
            <input id="qf-name" name="name" required autoComplete="name" placeholder="Your name" className={`mt-1 ${field}`} />
          </div>
          <div>
            <label className="eyebrow" htmlFor="qf-phone">Phone</label>
            <input id="qf-phone" name="phone" type="tel" required autoComplete="tel" placeholder="(236) 555-0123" className={`mt-1 ${field}`} />
          </div>
          <div>
            <label className="eyebrow" htmlFor="qf-email">Email</label>
            <input id="qf-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={`mt-1 ${field}`} />
          </div>
          <div>
            <label className="eyebrow" htmlFor="qf-service">Service type</label>
            <div className="relative mt-1">
              <select id="qf-service" name="service" className={`appearance-none pr-10 ${field}`} defaultValue="">
                <option value="" disabled>Select service type</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.title}</option>
                ))}
                <option value="other">Something else</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
            </div>
          </div>
          <p className="sm:col-span-2 text-[9px] leading-relaxed text-slate-600">
            By submitting this form you agree that Pacific Floors and Coatings may contact you by phone, text or email
            about your request. Consent is not a condition of purchase.
          </p>
          <Button
            type="submit"
            disabled={sending}
            aria-busy={sending}
            className="sm:col-span-2 h-auto py-3.5 text-xs font-bold uppercase tracking-wider"
          >
            {sending ? "Sending..." : "Get My Free Quote"}
          </Button>
        </form>
      )}
    </div>
  );
}
