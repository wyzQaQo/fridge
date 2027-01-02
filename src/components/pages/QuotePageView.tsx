"use client";

import { useState, type FormEvent } from "react";
import { Envelope, WhatsappLogo, Copy, Check } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SITE } from "@/data/site";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

const COUNTRIES = [
  "United States",
  "Germany",
  "Japan",
  "France",
  "Switzerland",
  "Austria",
  "United Kingdom",
  "Canada",
  "Netherlands",
  "Belgium",
  "Italy",
  "Spain",
  "Sweden",
  "Denmark",
  "Poland",
  "South Korea",
  "Singapore",
  "Australia",
  "UAE",
  "Saudi Arabia",
  "Brazil",
  "Mexico",
  "India",
  "Other",
];

interface QuotePageViewProps {
  locale: Locale;
}

export function QuotePageView({ locale }: QuotePageViewProps) {
  const dict = getDictionary(locale);
  const q = dict.quotePage;

  const [product, setProduct] = useState(q.productOptions[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [voltage, setVoltage] = useState("");
  const [message, setMessage] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const lines = [
      `100Freeze Technical RFQ (${locale.toUpperCase()})`,
      `Equipment / Model: ${product}`,
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      phone ? `Phone / WhatsApp: ${phone}` : null,
      `Destination Country: ${country}`,
      voltage ? `Site Power Supply: ${voltage}` : null,
      `Requirements:\n${message}`,
    ].filter(Boolean);

    setSubmittedSummary(lines.join("\n"));
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
              {q.title}
            </h1>
            <p className="mt-4 text-muted-foreground leading-relaxed"><RichText locale={locale} text={q.subtitle} /></p>
          </div>

          {submittedSummary ? (
            <div className="space-y-6 border border-primary/40 rounded-2xl bg-card/60 p-6 lg:p-10">
              <div>
                <h2 className="text-xl font-bold text-foreground">{q.submittedTitle}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {q.submittedBody}
                </p>
              </div>

              <pre className="whitespace-pre-wrap rounded-lg border border-border/50 bg-background/80 p-4 text-xs text-foreground font-mono leading-relaxed overflow-x-auto">
                {submittedSummary}
              </pre>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${SITE.contact.email}?subject=${encodeURIComponent(
                    `RFQ: ${product} - ${company}`
                  )}&body=${encodeURIComponent(submittedSummary)}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <Envelope weight="fill" className="h-4 w-4" aria-hidden="true" />
                  {q.sendEmailBtn}
                </a>
                <a
                  href={`${SITE.contact.whatsappUrl}?text=${encodeURIComponent(submittedSummary)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#20bd5a] transition-colors"
                >
                  <WhatsappLogo weight="fill" className="h-4 w-4" aria-hidden="true" />
                  {q.sendWhatsappBtn}
                </a>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border/40">
                <Button type="button" variant="outline" size="sm" onClick={handleCopy} className="gap-1.5">
                  {copied ? (
                    <Check weight="bold" className="h-4 w-4 text-primary" aria-hidden="true" />
                  ) : (
                    <Copy weight="bold" className="h-4 w-4" aria-hidden="true" />
                  )}
                  {copied ? q.copiedBtn : q.copyBtn}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setSubmittedSummary(null)}
                >
                  {q.resetBtn}
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rfq-form space-y-6 border border-border/40 rounded-2xl bg-card/50 p-6 lg:p-10"
            >
              {/* Product Interest */}
              <div className="rfq-field space-y-2">
                <Label htmlFor="rfq-product">{q.productLabel}</Label>
                <select
                  id="rfq-product"
                  name="product"
                  required
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {q.productOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name + Company */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rfq-field space-y-2">
                  <Label htmlFor="rfq-name">{q.nameLabel}</Label>
                  <Input
                    id="rfq-name"
                    name="name"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder={q.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-describedby="rfq-name-err"
                    className="rounded-md"
                  />
                  <p id="rfq-name-err" className="field-error-msg text-xs text-red-400">
                    {q.nameError}
                  </p>
                </div>

                <div className="rfq-field space-y-2">
                  <Label htmlFor="rfq-company">{q.companyLabel}</Label>
                  <Input
                    id="rfq-company"
                    name="company"
                    required
                    minLength={2}
                    autoComplete="organization"
                    placeholder={q.companyPlaceholder}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    aria-describedby="rfq-company-err"
                    className="rounded-md"
                  />
                  <p id="rfq-company-err" className="field-error-msg text-xs text-red-400">
                    {q.companyError}
                  </p>
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rfq-field space-y-2">
                  <Label htmlFor="rfq-email">{q.emailLabel}</Label>
                  <Input
                    id="rfq-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={q.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby="rfq-email-err"
                    className="rounded-md"
                  />
                  <p id="rfq-email-err" className="field-error-msg text-xs text-red-400">
                    {q.emailError}
                  </p>
                </div>

                <div className="rfq-field space-y-2">
                  <Label htmlFor="rfq-phone">{q.phoneLabel}</Label>
                  <Input
                    id="rfq-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder={q.phonePlaceholder}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-md"
                  />
                </div>
              </div>

              {/* Country + Site Voltage */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rfq-field space-y-2">
                  <Label htmlFor="rfq-country">{q.countryLabel}</Label>
                  <select
                    id="rfq-country"
                    name="country"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    aria-describedby="rfq-country-err"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">{q.countryPlaceholder}</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <p id="rfq-country-err" className="field-error-msg text-xs text-red-400">
                    {q.countryError}
                  </p>
                </div>

                <div className="rfq-field space-y-2">
                  <Label htmlFor="rfq-voltage">{q.voltageLabel}</Label>
                  <Input
                    id="rfq-voltage"
                    name="voltage"
                    placeholder={q.voltagePlaceholder}
                    value={voltage}
                    onChange={(e) => setVoltage(e.target.value)}
                    className="rounded-md"
                  />
                </div>
              </div>

              {/* Auto-sizing Requirements Textarea (field-sizing: content) */}
              <div className="rfq-field space-y-2">
                <Label htmlFor="rfq-message">{q.messageLabel}</Label>
                <Textarea
                  id="rfq-message"
                  name="message"
                  required
                  minLength={15}
                  placeholder={q.messagePlaceholder}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-describedby="rfq-message-err"
                  className="field-auto-size rounded-md"
                />
                <p id="rfq-message-err" className="field-error-msg text-xs text-red-400">
                  {q.messageError}
                </p>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                <RichText locale={locale} text={q.directHint} />{" "}
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="text-primary underline underline-offset-2"
                >
                  {SITE.contact.email}
                </a>{" "}
                {q.orWhatsapp}{" "}
                <a
                  href={SITE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] underline underline-offset-2"
                >
                  {SITE.contact.whatsappDisplay}
                </a>
                .
              </p>

              <Button type="submit" size="lg" className="w-full rounded-md cursor-pointer">
                {q.submitButton}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
