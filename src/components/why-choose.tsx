import { Headphones, Map, ShieldCheck } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Benefit = {
  icon: LucideIcon
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
  },
  {
    icon: Map,
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you whenever your journey needs you.",
  },
]

export default function WhyChoose() {
  return (
    <section className="bg-cyan-50 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center md:mb-12">
          <h2 className="text-3xl font-light text-gray-900 md:text-4xl">
            Why Choose Wanderlust
          </h2>
          <p className="mt-2 text-sm text-gray-500 md:text-base">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div
                key={benefit.title}
                className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm md:p-7"
              >
                <Icon className="mb-5 size-8 text-cyan-600" aria-hidden />
                <h3 className="mb-2 text-xl font-normal text-gray-900">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
