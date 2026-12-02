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
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">Our commitment</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <p className="m-0">Chuks Etuka Consulting is committed to ensuring digital accessibility for people with diverse abilities. We continually improve the user experience for everyone and apply the relevant accessibility standards.</p>
            </div>
          </section>
          <section>
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">Standards we follow</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <p className="m-0">We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA. These guidelines explain how to make web content more accessible for people with disabilities and more user-friendly for everyone.</p>
            </div>
          </section>
          <section>
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">What we do</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <p className="m-0">We take the following measures to ensure accessibility: we include accessibility as part of our design and development process; we use semantic HTML, appropriate colour contrast and keyboard-navigable interfaces; and we provide text alternatives for non-text content.</p>
            </div>
          </section>
          <section>
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">Known limitations</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <p className="m-0">Some third-party content embedded on this site, such as the Calendly booking widget, may not fully conform to our accessibility standards. We monitor these components and work with providers to improve accessibility where possible.</p>
            </div>
          </section>
          <section>
            <h2 className="m-0 font-sans text-xl font-semibold text-[#173f42] sm:text-2xl">Feedback</h2>
            <div className="mt-3 space-y-3 text-base leading-7 text-[#3f4848]">
              <p className="m-0">We welcome your feedback on the accessibility of this website. If you encounter any barriers or have suggestions for improvement, please contact us at <a className="font-semibold text-[#bb4e19] underline-offset-4 hover:underline" href="mailto:info@chuksetukaconsulting.com">info@chuksetukaconsulting.com</a>.</p>
            </div>
          </section>
        </div>
        <p className="mt-10 border-t border-[#dce3e1] pt-6 text-sm leading-6 text-[#596362]">
          Related: <Link className="font-semibold text-[#bb4e19] underline-offset-4 hover:underline" href="/privacy">Privacy policy</Link>.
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
