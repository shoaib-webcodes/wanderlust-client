import DestinationsBrowser from "@/components/destinations-browser"
import { fetchDestinations, type Destination } from "@/lib/destinations"

export default async function DestinationsPage() {
    let destinations: Destination[] = []
    let loadError: string | null = null

    try {
        destinations = await fetchDestinations()
    } catch {
        loadError =
            "We couldn't load destinations right now. Make sure the API server is running on http://localhost:8000."
    }

    return (
        <main className="flex-1 px-4 py-10 md:px-8">
            <div className="mx-auto max-w-6xl">
                <h1 className="text-4xl font-light tracking-tight text-gray-900 md:text-5xl">
                    Explore All Destinations
                </h1>
                <p className="mt-3 text-sm text-gray-500 md:text-base">
                    Find your perfect travel experience from our curated collection.
                </p>

                {loadError ? (
                    <div
                        role="alert"
                        className="mt-8 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-10 text-center text-sm text-destructive"
                    >
                        {loadError}
                    </div>
                ) : (
                    <DestinationsBrowser destinations={destinations} />
                )}
            </div>
        </main>
    )
}
