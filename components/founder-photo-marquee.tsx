import Image from "next/image"

const photos = [
  { src: "/images/1771853186642.jpeg", alt: "Chuks in traditional Igbo attire" },
  { src: "/images/1762874376567.jpeg", alt: "Chuks on a cobbled street in Canterbury" },
  { src: "/images/1768920137845.jpeg", alt: "Chuks smiling on a boat" },
  { src: "/images/1779802181910.jpeg", alt: "Chuks on a street in Nigeria" },
  { src: "/images/1790022052206.jpeg", alt: "Chuks holding Talk Like TED book" },
  { src: "/images/1775496917673.jpeg", alt: "Chuks laughing in the park" },
  { src: "/images/1781544422444.jpeg", alt: "Chuks at Wembley Stadium" },
]

export function FounderPhotoMarquee() {
  return (
    <section className="w-full" aria-label="Photos of Chuks">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <figure className="relative m-0 aspect-[4/3] overflow-hidden rounded-md bg-[#e9e5e2]" key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
              priority={index < 2}
            />
          </figure>
        ))}
      </div>
    </section>
  )
}
