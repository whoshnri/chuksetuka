import Link from "next/link";
import { PageIntro } from "./site-ui";
import { SiteShell } from "./site-shell";
import { CookiePreferences } from "./cookie-preferences";
import { PrivacyPolicyDownload } from "./privacy-policy-download";
import {
  cookiePolicySections,
  privacyPolicySections,
  privacyPolicyUpdated,
} from "@/lib/privacy-content";

function LegalDocument({
  sections,
}: {
  sections: ReadonlyArray<{ title: string; paragraphs: ReadonlyArray<string> }>;
}) {
  return (
    <div className="mt-10 max-w-3xl space-y-8">
      {sections.map((section) => (
        <section key={section.title}>
          <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">{section.title}</h2>
          <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
            {section.paragraphs.map((paragraph) => <p className="m-0" key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
      ))}
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <SiteShell activePage="legal">
      <article className="mx-auto w-full max-w-5xl px-5 pb-16 pt-10 sm:px-10 sm:pt-16 lg:px-14">
        <PageIntro eyebrow="Legal" title="Privacy policy" description="How Chuks Etuka Consulting handles information when you use this website." />
        <p className="mt-5 font-sans text-sm text-[#697271]">Last updated {privacyPolicyUpdated}</p>
        <PrivacyPolicyDownload />
        <LegalDocument sections={privacyPolicySections} />
        <p className="mt-10 border-t border-[#dce3e1] pt-6 text-sm leading-6 text-[#596362]">
          Related: <Link className="font-semibold text-[#bb4e19] underline-offset-4 hover:underline" href="/cookies">Cookie policy and settings</Link>.
        </p>
      </article>
    </SiteShell>
  );
}

export function AccessibilityStatementPage() {
  return (
    <SiteShell activePage="legal">
      <article className="mx-auto w-full max-w-5xl px-5 pb-16 pt-10 sm:px-10 sm:pt-16 lg:px-14">
        <PageIntro eyebrow="Legal" title="Accessibility statement" description="Our commitment to making this website accessible to everyone." />
        <div className="mt-10 max-w-3xl space-y-8">
          <section>
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">Our commitment and current status</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <p className="m-0">Chuks Etuka Consulting wants this website to be usable by as many people as possible. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. The website has not yet had a full independent accessibility audit, so we cannot claim that every page meets that standard. We are working to identify and fix barriers as the site develops.</p>
            </div>
          </section>
          <section>
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">Ways to use the site</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <ul className="m-0 list-disc space-y-2 pl-6">
                <li>Use the “Skip to main content” link at the start of a page, or move through links and controls with your keyboard.</li>
                <li>Use your browser or device settings to zoom, change colours or use a screen reader.</li>
                <li>Choose gallery images with the labelled image buttons; gallery images do not advance automatically.</li>
                <li>The site supports the reduced-motion preference provided by your operating system.</li>
                <li>Contact form fields have visible labels, and meaningful images include text alternatives.</li>
              </ul>
              <p className="m-0">We do not currently provide an accessibility overlay such as Recite Me. We aim to make the site itself more accessible and compatible with the browser and assistive technology you already use.</p>
            </div>
          </section>
          <section>
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">Known limitations</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <p className="m-0">The booking calendar is provided by Calendly. Its controls and accessibility are managed partly by that service, and may not work equally well with every assistive technology. The downloadable Pulse Check report may not be fully tagged for screen readers. If either creates a barrier, contact us and we will discuss another way to arrange a call or provide your results.</p>
            </div>
          </section>
          <section>
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">Tell us about an accessibility issue</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <p className="m-0">If you cannot use part of the site, need information in another format or have an accessibility suggestion, email <a className="font-semibold text-[#0f6e73] underline decoration-2 underline-offset-4 hover:text-[#0b5d62]" href="mailto:info@chuksetukaconsulting.com">info@chuksetukaconsulting.com</a>. Please tell us which page or feature you were using and what would help. We will do our best to respond and provide a suitable alternative.</p>
            </div>
          </section>
        </div>
        <p className="mt-10 border-t border-[#dce3e1] pt-6 text-sm leading-6 text-[#596362]">
          Last reviewed 25 December 2026. Related: <Link className="font-semibold text-[#0f6e73] underline decoration-2 underline-offset-4 hover:text-[#0b5d62]" href="/privacy">Privacy policy</Link>.
        </p>
      </article>
    </SiteShell>
  );
}

export function CookiePolicyPage() {
  return (
    <SiteShell activePage="legal">
      <article className="mx-auto w-full max-w-5xl px-5 pb-16 pt-10 sm:px-10 sm:pt-16 lg:px-14">
        <PageIntro eyebrow="Legal" title="Cookie policy" description="The browser storage this site uses and how to change your choices." />
        <p className="mt-5 font-sans text-sm text-[#697271]">Last updated {privacyPolicyUpdated}</p>
        <LegalDocument sections={cookiePolicySections} />
        <CookiePreferences />
        <p className="mt-8 border-t border-[#dce3e1] pt-6 text-sm leading-6 text-[#596362]">
          Read our <Link className="font-semibold text-[#bb4e19] underline-offset-4 hover:underline" href="/privacy">Privacy policy</Link> for information about personal data.
        </p>
      </article>
    </SiteShell>
  );
}
