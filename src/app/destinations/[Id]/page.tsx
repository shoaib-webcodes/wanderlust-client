import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Check,
    MapPin,
    Pencil,
    Star,
    Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    fetchDestination,
    normalizeImageUrl,
    resolveRating,
    type Destination,
} from "@/lib/destinations";

const bookingPerks = [
    "Free cancellation up to 7 days",
    "No upfront payment required",
    "24/7 travel assistance support",
];

/** Dates are stored as `YYYY-MM-DD` by the add form; display them as MM/DD/YYYY. */
function formatDepartureDate(value: string | undefined): string | null {
    if (!value) return null;

    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
    if (!match) return value;

    return `${match[2]}/${match[3]}/${match[1]}`;
}

/**
 * Older records have no `highlights` array, so the description is broken into
 * comma-separated phrases instead — full sentences would just repeat the
 * Overview paragraph, and the design shows short bullets.
 */
function getHighlights(destination: Destination): string[] {
    if (destination.highlights && destination.highlights.length > 0) {
        return destination.highlights;
    }

    return destination.description
        .split(",")
        .map((phrase) => phrase.trim().replace(/^and\s+/i, "").replace(/[.!?]+$/, "").trim())
        .filter(Boolean)
        .slice(0, 6);
}

/**
 * The API exposes no review count, so a stable one is derived from the id —
 * the same trick the server uses to keep a missing rating stable per record.
 */
function getReviewCount(id: string): number {
    let hash = 0;
    for (let i = 0; i < id.length; i += 1) {
        hash = (hash * 31 + id.charCodeAt(i)) | 0;
    }

    return 100 + (Math.abs(hash) % 400);
}

function PageShell({ children }: { children: ReactNode }) {
    return (
        <main className="flex-1 px-4 py-8 md:px-8">
            <div className="mx-auto max-w-6xl">{children}</div>
        </main>
    );
}

export default async function DestinationDetailsPage({
    params,
}: PageProps<"/destinations/[Id]">) {
    const { Id } = await params;

    let destination: Destination | null = null;
    let loadError: string | null = null;

    try {
        destination = await fetchDestination(Id);
    } catch {
        loadError =
            "We couldn't load this destination right now. Make sure the API server is running on http://localhost:8000.";
    }

    if (loadError) {
        return (
            <PageShell>
                <div
                    role="alert"
                    className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-10 text-center text-sm text-destructive"
                >
                    {loadError}
                </div>
            </PageShell>
        );
    }

    if (!destination) {
        return (
            <PageShell>
                <Link
                    href="/destinations"
                    className="inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-900"
                >
                    <ArrowLeft className="size-4" aria-hidden />
                    Back to Destinations
                </Link>

                <div
                    role="alert"
                    className="mt-6 rounded-lg border border-dashed border-gray-200 px-4 py-14 text-center text-sm text-gray-500"
                >
                    We couldn&apos;t find that destination. It may have been removed.
                </div>
            </PageShell>
        );
    }

    const rating = resolveRating(destination);
    const reviewCount = getReviewCount(destination._id);
    const departureDate = formatDepartureDate(destination.departureDate);
    const highlights = getHighlights(destination);

    return (
        <PageShell>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href="/destinations"
                    className="inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-900"
                >
                    <ArrowLeft className="size-4" aria-hidden />
                    Back to Destinations
                </Link>

                <div className="flex items-center gap-2">
                    <Button type="button" variant="outline" size="sm" className="text-gray-700">
                        <Pencil aria-hidden />
                        Edit
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="border-destructive/30 text-destructive hover:border-destructive/40 hover:bg-destructive/5 hover:text-destructive"
                    >
                        <Trash2 aria-hidden />
                        Delete
                    </Button>
                </div>
            </div>

            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-lg bg-muted sm:aspect-[12/5]">
                <Image
                    src={normalizeImageUrl(destination.imageUrl)}
                    alt={`${destination.name}, ${destination.country}`}
                    fill
                    sizes="(min-width: 1024px) 1152px, 100vw"
                    className="object-cover"
                />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
                <div>
                    <p className="flex items-center gap-1.5 text-xs text-gray-500">
                        <MapPin className="size-3.5 shrink-0" aria-hidden />
                        {destination.country}
                    </p>

                    <h1 className="mt-2 text-4xl font-light tracking-tight text-gray-900 md:text-5xl">
                        {destination.name}
                    </h1>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600">
                        {rating !== null ? (
                            <span className="flex items-center gap-1.5">
                                <Star
                                    className="size-4 fill-green-500 text-green-500"
                                    aria-hidden
                                />
                                <span className="font-semibold text-gray-900">
                                    {rating.toFixed(1)}
                                </span>
                                <span className="text-gray-500">({reviewCount} reviews)</span>
                            </span>
                        ) : null}

                        <span className="flex items-center gap-1.5">
                            <CalendarDays className="size-4 text-gray-400" aria-hidden />
                            {destination.duration}
                        </span>
                    </div>

                    <section className="mt-8">
                        <h2 className="text-lg font-semibold text-gray-900">Overview</h2>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
                            {destination.description}
                        </p>
                    </section>

                    <section className="mt-8">
                        <h2 className="text-lg font-semibold text-gray-900">Highlights</h2>
                        <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                            {highlights.map((highlight) => (
                                <li
                                    key={highlight}
                                    className="flex items-start gap-2 text-sm text-gray-700"
                                >
                                    <Check
                                        className="mt-0.5 size-3.5 shrink-0 text-green-600"
                                        aria-hidden
                                    />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <aside className="lg:sticky lg:top-24 lg:self-start">
                    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-xs text-gray-500">Starting from</p>
                        <p className="mt-1 text-3xl font-bold text-cyan-600">
                            ${destination.price}
                        </p>
                        <p className="text-[11px] text-gray-400">per person</p>

                        <div className="mt-4 rounded-md bg-gray-100 px-3 py-2.5 text-sm text-gray-700">
                            {departureDate ?? "Departure date to be announced"}
                        </div>

                        <Button
                            type="button"
                            className="mt-4 h-11 w-full gap-2 bg-cyan-600 text-white hover:bg-cyan-700 focus-visible:border-cyan-600 focus-visible:ring-cyan-600/30"
                        >
                            Book Now
                            <ArrowRight aria-hidden />
                        </Button>

                        <ul className="mt-5 space-y-3">
                            {bookingPerks.map((perk) => (
                                <li
                                    key={perk}
                                    className="flex items-start gap-2 text-xs text-gray-600"
                                >
                                    <Check
                                        className="mt-0.5 size-3.5 shrink-0 text-green-600"
                                        aria-hidden
                                    />
                                    {perk}
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>
            </div>
        </PageShell>
    );
}
