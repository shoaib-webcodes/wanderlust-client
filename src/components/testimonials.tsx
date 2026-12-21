"use client"

import Image from "next/image"
import { useRef } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Testimonial = {
  quote: string
  name: string
  location: string
  image: string
  alt: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      "The Bali Trip Was Absolutely Magical! Every Detail Was Perfect From The Luxurious Resorts To The Warm Hospitality. The Cultural Experiences Were Unforgettable.",
    name: "Michael Chen",
    location: "Singapore",
    image: "/images/person1.png",
    alt: "Portrait of Michael Chen",
  },
  {
    quote:
      "Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!",
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/images/person2.png",
    alt: "Portrait of Sarah Johnson",
  },
  {
    quote:
      "Safari In Kenya Was A Once-In-A-Lifetime Experience. We Saw The Big Five Up Close And The Lodges Were Exceptional. Everything Ran Seamlessly.",
    name: "Amara Okafor",
    location: "London, UK",
    image: "/images/person2.png",
    alt: "Portrait of Amara Okafor",
  },
  {
    quote:
      "From Booking To The Final Sunset Cruise, The Team Thought Of Everything. Kyoto In Autumn Was Pure Magic And The Local Food Tours Were A Highlight.",
    name: "David Park",
    location: "Toronto, Canada",
    image: "/images/person1.png",
    alt: "Portrait of David Park",
  },
]

const navButtonClass =
  "size-10 rounded-full border border-gray-300 bg-white text-gray-700 shadow-none hover:bg-gray-100 hover:text-gray-900"

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>("[data-slide]")
    const step = card ? card.offsetWidth + 24 : track.clientWidth
    track.scrollBy({ left: direction * step, behavior: "smooth" })
  }

  return (
    <section className="bg-white px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-start justify-between gap-6">
          <div>
            <h2 className="text-3xl font-light text-gray-900 md:text-4xl">
              What Travelers Say
            </h2>
            <p className="mt-2 text-sm text-gray-500 md:text-base">
              Real experiences from our happy travelers
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Button
              type="button"
              aria-label="Previous testimonials"
              className={cn(navButtonClass, "size-9 md:size-10")}
              onClick={() => scrollByCard(-1)}
            >
              <ArrowLeft className="size-4" />
            </Button>
            <Button
              type="button"
              aria-label="Next testimonials"
              className={cn(navButtonClass, "size-9 md:size-10")}
              onClick={() => scrollByCard(1)}
            >
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              data-slide
              className="flex min-w-[85%] snap-start items-stretch gap-5 rounded-lg border border-gray-200 bg-white p-5 sm:min-w-[calc(50%-0.75rem)] md:p-6"
            >
              <div className="flex flex-1 flex-col justify-between gap-6">
                <blockquote className="text-sm leading-relaxed font-medium text-gray-900">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm">
                  <div className="text-cyan-600">— {testimonial.name}</div>
                  <div className="mt-1 text-xs text-gray-400">
                    {testimonial.location}
                  </div>
                </figcaption>
              </div>
              <Image
                src={testimonial.image}
                alt={testimonial.alt}
                width={140}
                height={140}
                className="size-28 shrink-0 rounded-lg object-cover md:size-36"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
