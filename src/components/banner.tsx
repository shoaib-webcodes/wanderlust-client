import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type SearchField = {
  id: string
  label: string
  placeholder: string
}

const searchFields: SearchField[] = [
  { id: "location", label: "Location", placeholder: "Address, City Or Zip" },
  { id: "date-duration", label: "Date/Duration", placeholder: "Anytime / 7 days" },
  { id: "budget", label: "Budget", placeholder: "$0 - $3000" },
  { id: "people", label: "People", placeholder: "1-10" },
]

const ctaClass =
  "h-auto gap-2 px-6 py-3 text-xs uppercase tracking-wider md:px-7 md:text-sm"

export default function Banner() {
  return (
    <section className="relative flex min-h-[580px] flex-col overflow-hidden">
      <Image
        src="/images/Banner.png"
        alt="Aerial view of a turquoise bay surrounded by green hills"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5 px-4 pt-12 pb-10 text-center">
        <h1 className="text-4xl leading-[1.15] font-light text-white sm:text-5xl md:text-6xl">
          Discover Your
          <br />
          Next Adventure
        </h1>
        <p className="max-w-[540px] text-sm text-white/90 md:text-base">
          Explore breathtaking destinations and create unforgettable memories with
          our curated travel experiences.
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
          <Button
            type="button"
            className={cn(ctaClass, "bg-cyan-600 text-white hover:bg-cyan-700")}
          >
            Explore Now
            <ArrowRight className="size-3.5" />
          </Button>
          <Button
            type="button"
            variant="outline"
            className={cn(
              ctaClass,
              "border-white/70 bg-transparent text-white shadow-none hover:bg-white/10 hover:text-white"
            )}
          >
            View Destination
          </Button>
        </div>
      </div>

      <div className="relative z-10 flex flex-col bg-black/50 md:flex-row">
        {searchFields.map((field, index) => (
          <div
            key={field.id}
            className={cn(
              "flex flex-1 flex-col justify-center gap-1 px-4 py-3 md:px-6",
              index < searchFields.length - 1 &&
                "border-b border-white/20 md:border-r md:border-b-0"
            )}
          >
            <label
              htmlFor={field.id}
              className="text-[13px] font-semibold text-white"
            >
              {field.label}
            </label>
            <input
              id={field.id}
              name={field.id}
              type="text"
              placeholder={field.placeholder}
              className="w-full bg-transparent text-[13px] text-white outline-none placeholder:text-white/55"
            />
          </div>
        ))}
        <Button
          type="button"
          className="h-auto w-full shrink-0 rounded-none bg-cyan-600 px-8 py-4 text-base text-white hover:bg-cyan-700 md:w-36"
        >
          Search
        </Button>
      </div>
    </section>
  )
}
