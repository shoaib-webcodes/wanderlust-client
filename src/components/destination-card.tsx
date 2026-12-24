import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Star } from "lucide-react";
import { normalizeImageUrl, type Destination } from "@/lib/destinations";

const cardImageSizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export default function DestinationCard({ destination }: { destination: Destination }) {
    const hasRating = typeof destination.rating === "number";

    return (
        <article className="flex flex-col">
            <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                <Image
                    src={normalizeImageUrl(destination.imageUrl)}
                    alt={`${destination.name}, ${destination.country}`}
                    fill
                    sizes={cardImageSizes}
                    className="object-cover"
                />

                {hasRating ? (
                    <span className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-medium text-gray-900 shadow-sm">
                        {destination.rating!.toFixed(1)}
                        <Star className="size-3 fill-current" aria-hidden />
                    </span>
                ) : null}
            </div>

            <div className="mt-3 flex flex-col gap-1.5">
                <p className="flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="size-3.5 shrink-0" aria-hidden />
                    {destination.country}
                </p>

                <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-base font-normal text-gray-900">{destination.name}</h2>
                    <p className="flex shrink-0 items-baseline gap-1">
                        <span className="text-base font-semibold text-gray-900">
                            ${destination.price}
                        </span>
                        <span className="text-[9px] text-gray-400">Premium</span>
                    </p>
                </div>

                <p className="flex items-center gap-1.5 text-xs text-gray-500">
                    <CalendarDays className="size-3.5 shrink-0" aria-hidden />
                    {destination.duration}
                </p>

                <Link
                    href={`/destinations/${destination._id}`}
                    className="mt-1 inline-flex w-fit items-center gap-1 text-xs font-semibold tracking-wide text-cyan-600 uppercase transition-colors hover:text-cyan-700"
                >
                    Book Now
                    <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
            </div>
        </article>
    );
}
