import Image from "next/image"
import { ActionLink, paperAssets } from "./site-ui"

const images = [
  { src: "/assets/tedx-chuks.jpg", alt: "Chuks at TEDx Trafford" },
  { src: paperAssets.serviceKeynote, alt: "Chuks speaking to a conference audience", fit: "object-top" },
  { src: "/assets/gallery-two.jpg", alt: "Chuks at a workshop session" },
  { src: "/assets/founder-audience.jpg", alt: "Chuks speaking to an audience", fit: "object-top" },
]

export function HomeMasterclassFeature() {
  return (
    <section className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-lg bg-[#173f42] text-white lg:grid-cols-2" aria-labelledby="home-masterclass-title">
      <div className="grid grid-cols-2 gap-2 p-2 sm:gap-3 sm:p-3">
        {images.map((image) => (
          <figure className="relative m-0 aspect-[4/3] overflow-hidden rounded-md bg-[#315c5e]" key={image.src}>
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className={`object-cover ${image.fit ?? ""}`} />
          </figure>
        ))}
      </div>
      <div className="flex flex-col items-start justify-center gap-4 px-6 py-8 sm:px-10 sm:py-12">
        <h2 id="home-masterclass-title" className="m-0 max-w-[16ch] font-[var(--font-heading)] text-3xl font-bold leading-tight tracking-[-.03em] !text-white sm:text-4xl">
          Stop panicking about saying the wrong thing.
        </h2>
        <p className="m-0 max-w-[40ch] text-lg font-semibold leading-snug text-white">
          Start building an inclusive culture.
        </p>
        <p className="m-0 max-w-[52ch] text-base leading-7 text-white/90">
          A practical masterclass for leaders who want to move from good intentions to tangible action.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <ActionLink href="/masterclass" variant="orange">View the masterclass</ActionLink>
          <ActionLink href="/book-a-call" variant="text-white">Book a discovery call</ActionLink>
        </div>
      </div>
    </section>
  )
}
