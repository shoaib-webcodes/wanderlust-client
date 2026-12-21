import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Cta() {
  return (
    <section className="relative flex min-h-[320px] items-center justify-center overflow-hidden px-4 py-20 md:min-h-[380px]">
      <Image
        src="/images/CTA.png"
        alt="Airplane flying over a tropical island"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden />

      <div className="relative z-10 flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl leading-tight font-light text-white md:text-5xl">
          Ready To Start Your Journey?
        </h2>
        <p className="max-w-lg text-sm text-white/85 md:text-base">
          Join thousands of travelers who have discovered the world with us
        </p>
        <Link
          href="/destinations"
          className="mt-4 inline-flex items-center gap-3 bg-white px-7 py-3.5 text-xs font-medium tracking-widest text-neutral-900 uppercase transition-colors hover:bg-neutral-100"
        >
          Book Your Trip Today
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  )
}
