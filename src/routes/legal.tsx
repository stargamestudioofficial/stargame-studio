import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/sg/Shell";
import { breadcrumbLd, pageHead } from "@/content/site";

export const Route = createFileRoute("/legal")({
  head: () =>
    pageHead({
      metaTitle: "Legal, Privacy, Refunds & Accessibility — Stargame Studio",
      description:
        "Complete legal disclosures for Stargame Studio (SG Studio): Privacy Policy, Cookie Policy, Terms & Refund Policy, Business Details, Local Laws, WCAG 2.1 AA Accessibility, and 100% Man-Made Art / AI-Assisted Code disclosure.",
      path: "/legal",
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Legal, Privacy & Accessibility", path: "/legal" },
        ]),
      ],
    }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <Shell>
      <div className="max-w-3xl space-y-6 text-left">
        <div>
          <h1 className="sg-display text-3xl text-primary sm:text-5xl">Legal, Privacy &amp; Accessibility</h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Clear policies, refund rules, business details, and accessibility commitments for visitors and clients worldwide. Effective November 2026.
          </p>
        </div>

        <section className="rounded-xl border border-primary/50 bg-card p-6 space-y-3">
          <h2 className="sg-display text-xl text-primary">100% Man-Made Art &amp; AI Code Disclosure</h2>
          <p className="text-sm leading-relaxed text-foreground">
            Every artwork, character sheet, animation, Roblox UGC, icon, comic, and wallpaper produced by Stargame Studio is <strong>100% drawn and made by human artists</strong>—never AI-generated.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            For complete transparency: <strong>the only part of this project created with AI assistance is the website code</strong>.
          </p>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 space-y-3">
          <h2 className="sg-display text-xl text-primary">Business Details &amp; Applicable Laws</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li><strong>Studio Name:</strong> Stargame Studio (SG Studio) — Independent Game &amp; Design Studio</li>
            <li><strong>Operating Regions:</strong> Managed from Trinidad &amp; Tobago (Founder: Lionel) and the Netherlands (Co-Founder: Damian), with Co-Founder Charlie in Poland.</li>
            <li><strong>Official Contact:</strong> <a href="mailto:stargamestudioofficial@gmail.com" className="text-primary underline">stargamestudioofficial@gmail.com</a></li>
            <li><strong>Applicable Privacy Laws:</strong> We align with the Trinidad &amp; Tobago Data Protection Act, EU/Netherlands GDPR, UK GDPR, California CCPA/CPRA, and US COPPA (strict 13+ minimum age; 16+ in the EU/EEA without parental consent).</li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 space-y-3">
          <h2 className="sg-display text-xl text-primary">Privacy Policy &amp; Cookie Policy</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li><strong>Only Necessary Data:</strong> We collect only what you explicitly submit (such as your email and contact handle for commissions, or optional account details). We never sell personal data.</li>
            <li><strong>Essential Storage:</strong> Used strictly to remember your language, accessibility settings, cookie choice, and login session.</li>
            <li><strong>Analytics Tracking:</strong> Optional Google Analytics loads only if you click &quot;Accept all&quot; on the cookie banner. Choosing &quot;Essential only&quot; keeps analytics disabled.</li>
            <li><strong>Third-Party Services:</strong> Commission delivery uses FormSubmit, sign-up security uses Google reCAPTCHA, and fonts load from Google Fonts.</li>
            <li><strong>Your Rights:</strong> Request access, correction, or permanent deletion of your data anytime by emailing <a href="mailto:stargamestudioofficial@gmail.com" className="text-primary underline">stargamestudioofficial@gmail.com</a>.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 space-y-3">
          <h2 className="sg-display text-xl text-primary">Terms of Service &amp; Refund Policy</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li><strong>Commissions &amp; Refunds:</strong> Full refund is available before sketching/work begins. Once sketching starts, refunds are prorated based on work completed. Completed and approved custom digital artwork is non-refundable. Payments made via Robux are also subject to Roblox Corporation&apos;s Terms of Use.</li>
            <li><strong>Image Copyright &amp; DMCA:</strong> Every artwork belongs to Stargame Studio and/or its credited artist. Reselling, claiming as your own, or using studio artwork to train AI models without written permission is prohibited. For copyright or former artist attribution requests, email <a href="mailto:stargamestudioofficial@gmail.com" className="text-primary underline">stargamestudioofficial@gmail.com</a>.</li>
            <li><strong>Independent Studio Disclaimer:</strong> Stargame Studio is not affiliated with, sponsored by, or endorsed by Roblox Corporation, Discord Inc., Meta, or Google LLC.</li>
            <li><strong>Photosensitivity Notice:</strong> Some studio animations (including the Willow Tree Multi-Project Trailer) contain flashing lights and are clearly labeled before playback.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 space-y-3">
          <h2 className="sg-display text-xl text-primary">Physical Merch &amp; Dropshipping Policy</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li><strong>Print-on-Demand Fulfillment:</strong> Clothing and phone cases are printed to order and shipped worldwide. Shipping times and any applicable local customs duties or VAT/taxes are confirmed before payment.</li>
            <li><strong>Damaged or Misprinted Items:</strong> Report any misprint or shipping damage within 14 days of delivery with a photo to <a href="mailto:stargamestudioofficial@gmail.com" className="text-primary underline">stargamestudioofficial@gmail.com</a> for a free replacement or refund.</li>
            <li><strong>EU/UK Consumer Notice:</strong> Standard non-personalized physical goods follow applicable EU/UK 14-day return rules; custom personalized items made to your specific measurements or custom art are non-returnable unless defective.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 space-y-3">
          <h2 className="sg-display text-xl text-primary">Physical Merch &amp; Dropshipping Policy</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li><strong>Print-on-Demand Fulfillment:</strong> Clothing and phone cases are printed to order and shipped worldwide. Shipping times and any applicable local customs duties or VAT/taxes are confirmed before payment.</li>
            <li><strong>Damaged or Misprinted Items:</strong> Report any misprint or shipping damage within 14 days of delivery with a photo to <a href="mailto:stargamestudioofficial@gmail.com" className="text-primary underline">stargamestudioofficial@gmail.com</a> for a free replacement or refund.</li>
            <li><strong>EU/UK Consumer Notice:</strong> Standard non-personalized physical goods follow applicable EU/UK 14-day return rules; custom personalized items made to your specific measurements or custom art are non-returnable unless defective.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 space-y-3">
          <h2 className="sg-display text-xl text-primary">Accessibility Statement (WCAG 2.1 AA)</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            We build for WCAG 2.1 Level AA accessibility across phones, tablets, and desktops: descriptive alt text, high-contrast mode, text scaling up to 130%, reduced motion, keyboard-friendly forms and carousels, clear button labels, and skip-to-content navigation. Report any accessibility barrier to <a href="mailto:stargamestudioofficial@gmail.com" className="text-primary underline">stargamestudioofficial@gmail.com</a>.
          </p>
        </section>
      </div>
    </Shell>
  );
}
