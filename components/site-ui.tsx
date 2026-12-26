import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "./phosphor-icons"
import type { ReactNode } from "react"
import { FooterNewsletter } from "./footer-newsletter"

export const paperAssets = {
  logo: "/assets/logo.png",
  homeHero: "/assets/home-hero.jpg",
  homeTraining: "/assets/home-training.jpg",
  homeSpeaker: "/assets/home-speaker.jpg",
  homeEvent: "/assets/home-event.jpg",
  homeWorkshop: "/assets/home-workshop.jpg",
  reedLearning: "/assets/reed-learning.png",
  aboutPortrait: "/assets/about-portrait.jpg",
  aboutWorkshop: "/assets/about-workshop.jpg",
  serviceTraining: "/assets/service-training.jpg",
  serviceStrategy: "/assets/service-strategy.jpg",
  serviceLeadership: "/assets/service-leadership.jpg",
  serviceKeynote: "/assets/service-keynote.jpg",
  testimonial: "/assets/testimonial.jpg",
  galleryOne: "/assets/gallery-one.jpg",
  galleryTwo: "/assets/gallery-two.jpg",
  galleryThree: "/assets/gallery-three.jpg",
  galleryFour: "/assets/gallery-four.jpg",
  insightOne: "/assets/insight-one.jpg",
  insightTwo: "/assets/insight-two.jpg",
  insightThree: "/assets/insight-three.jpg",
  masterclassHero: "/assets/masterclass-hero.jpg",
  galleryAdvanceUk: "/assets/gallery-advance-uk.jpg",
  logoRuna: "/assets/logo-runa.jpg",
  logoHope: "/assets/logo-hope.jpg",
  logoAdvanceUk: "/assets/logo-advance-uk.jpg",
}

export function SocialLinks({ className = "" }: { className?: string } = {}) {
  return (
    <div role="group" aria-label="Social media" className={`social-links${className ? ` ${className}` : ""}`}>
      <a href="https://www.youtube.com/@ctowithChuksandruna" target="_blank" rel="noreferrer" className="social-link" aria-label="YouTube (opens in a new tab)">
        <Image src="/assets/youtube-mono.svg" alt="" width={16} height={16} aria-hidden="true" />
      </a>
      <a href="https://www.linkedin.com/in/chuks-etuka-assoc-cipd-42591632" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn (opens in a new tab)">
        <Image src="/assets/linkedin-default.svg" alt="" width={16} height={16} aria-hidden="true" />
      </a>
    </div>
  )
}

type PageIntroProps = {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
  className?: string
}

export function PageIntro({ eyebrow, title, description, children, className }: PageIntroProps) {
  return (
    <header className={`page-intro${className ? ` ${className}` : ""}`}>
      <h1>{title}</h1>
      {description && <p className="page-intro__description">{description}</p>}
      {children}
    </header>
  )
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function ActionLink({
  href,
  children,
  variant = "teal",
  className = "",
}: {
  href: string
  children: ReactNode
  variant?: "teal" | "orange" | "outline" | "text" | "text-white"
  className?: string
}) {
  return (
    <Link href={href} className={`action-link action-link--${variant}${className ? ` ${className}` : ""}`}>
      <span>{children}</span>
      <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
    </Link>
  )
}

export function PageCta({
  title,
  description,
  primaryLabel = "Book a discovery call",
  primaryHref = "/book-a-call",
  className = "",
}: {
  title: string
  description: string
  primaryLabel?: string
  primaryHref?: string
  className?: string
}) {
  return (
    <section className={`page-cta${className ? ` ${className}` : ""}`} aria-label="Next steps">
      <div className="page-cta__copy">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="page-cta__actions">
        <ActionLink href={primaryHref} variant="orange">{primaryLabel}</ActionLink>
        <ActionLink href="/contact" variant="outline">Send me a message</ActionLink>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <nav aria-label="Explore">
          <span className="site-footer__label">Explore</span>
          <Link href="/founder">About Chuks</Link>
          <Link href="/about">What We Do</Link>
          <Link href="/services">Services</Link>
          <Link href="/testimonials">Testimonials</Link>
          <Link href="/masterclass">Masterclass</Link>
          <Link href="/pulse-check">Pulse Check</Link>
          <Link href="/blogs">Blogs</Link>
        </nav>
        <div className="site-footer__brand-group">
          <Link href="/" className="site-footer__brand" aria-label="Chuks Etuka Consulting home">
            <Image src={paperAssets.logo} alt="Chuks Etuka Consulting" width={190} height={90} />
          </Link>
          <FooterNewsletter />
        </div>
        <nav aria-label="Connect">
          <span className="site-footer__label">Connect</span>
          <Link href="/book-a-call">Book a discovery call</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/faqs">Frequently asked questions</Link>
        </nav>
      </div>
      <div className="site-footer__bottom">
        <p>© 2026 Chuks Etuka Consulting</p>
        <nav aria-label="Legal information"><Link href="/accessibility">Accessibility statement</Link><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies</Link></nav>
      </div>
    </footer>
  )
}

export function PartnerSection({
  className = "",
  title = "Chuks Etuka Consulting × Reed Learning",
}: { showEyebrow?: boolean; className?: string; title?: string } = {}) {
  const isFeatured = className.includes("partner-section--featured")
  const featuredSectionClassName = isFeatured
    ? "!flex !min-h-[360px] !flex-col !justify-start !gap-4 !rounded-none !border-0 !bg-[var(--brand-green-ink)] !p-[32px_clamp(20px,3vw,32px)_112px] text-white [clip-path:url(#shape-pear-br)] max-[980px]:!px-6 max-[980px]:!pt-7 max-[980px]:!pb-24 max-[640px]:!px-5"
    : "rounded-xl!"
  const featuredContentClassName = isFeatured
    ? "!flex !h-full !flex-1 !flex-col !items-start !gap-4 !border-0 !bg-transparent !p-0 !shadow-none"
    : ""
  const logoLayoutClassName = isFeatured
    ? "!flex !w-full !flex-none !flex-row !items-center !justify-center !gap-[clamp(12px,2vw,24px)]"
    : ""
  const featuredLogoClassName = isFeatured
    ? "!w-[136px] !h-16 !min-w-0 !max-w-[136px] !flex-[1_1_136px] !rounded-[var(--ui-radius)] !bg-white !p-[8px_12px] object-contain object-center"
    : "bg-white! max-w-[300px]! mx-auto! rounded-xl!"
  const featuredXClassName = isFeatured
    ? "!grid !h-auto !w-[clamp(42px,5vw,60px)] !flex-none !place-items-center !text-white font-serif !text-[clamp(44px,5vw,60px)] !font-normal !leading-none"
    : ""
  const featuredCopyClassName = isFeatured ? "!flex-1 !text-white" : ""
  const featuredDescriptionClassName = isFeatured ? "!text-white/90" : ""
  const featuredLinkClassName = isFeatured
    ? "!mt-auto !bg-white !text-[#0a0a0a] hover:!bg-[#f1f1f1] hover:!text-[#0a0a0a]"
    : ""

  return (
    <section className={`partner-section ${featuredSectionClassName}${className ? ` ${className}` : ""}`}>
      <div className={`partner-section__content ${featuredContentClassName}`}>
        <div className={`partner-section__logos ${logoLayoutClassName}`} aria-label="Chuks Etuka Consulting in partnership with Reed Learning">
          <Image src={paperAssets.logo} alt="Chuks Etuka Consulting" width={190} height={90} className={`partner-section__brand-logo ${featuredLogoClassName}`} />
          <span className={`partner-section__x ${featuredXClassName}`} aria-hidden="true">×</span>
          <Image src={paperAssets.reedLearning} alt="Reed Learning" width={180} height={90} className={`partner-section__logo ${featuredLogoClassName}`} />
        </div>
        <div className={`partner-section__copy ${featuredCopyClassName}`}>
          <h2>We partner with Reed Learning</h2>
          <p className={featuredDescriptionClassName}>Together we make high-quality training and professional development easier to access. Their curated learning packages, digital and in-person courses, and tailored advice help organisations find the right learning for their people.</p>
          <a href="https://www.reedlearning.com/" target="_blank" rel="noreferrer" className={`action-link action-link--teal ${featuredLinkClassName}`}>
            <span>Explore Reed Learning</span> <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
