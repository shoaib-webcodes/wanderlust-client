"use client"

import { useMemo, useState } from "react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import DestinationCard from "@/components/destination-card"
import {
    destinationCategories,
    priceRangeOptions,
    sortOptions,
    type Destination,
} from "@/lib/destinations"

// `h-11`/`text-xs` have to win over the trigger's built-in `data-[size=default]:h-9`
// and `text-sm`, which is why the important modifier is applied here.
const filterTriggerClass =
    "h-11! w-full text-xs! font-medium tracking-wider uppercase"

const allCategories = { value: "all", label: "All Categories" }
const categoryOptions = [allCategories, ...destinationCategories]

export default function DestinationsBrowser({
    destinations,
}: {
    destinations: Destination[]
}) {
    const [category, setCategory] = useState<string | null>(null)
    const [priceRange, setPriceRange] = useState<string | null>(null)
    const [sortBy, setSortBy] = useState<string | null>(null)

    const visibleDestinations = useMemo(() => {
        const range = priceRangeOptions.find((option) => option.value === priceRange)

        const filtered = destinations.filter((destination) => {
            if (category && category !== "all" && destination.category !== category) {
                return false
            }

            if (range) {
                const price = Number(destination.price)
                if (price < range.min || price >= range.max) {
                    return false
                }
            }

            return true
        })

        const sorted = [...filtered]

        if (sortBy === "price-asc") {
            sorted.sort((a, b) => Number(a.price) - Number(b.price))
        } else if (sortBy === "price-desc") {
            sorted.sort((a, b) => Number(b.price) - Number(a.price))
        } else if (sortBy === "name-asc") {
            sorted.sort((a, b) => a.name.localeCompare(b.name))
        } else if (sortBy === "rating-desc") {
            sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        } else {
            // "Newest First" (also the state before a sort is picked).
            // ObjectIds embed their creation time, so a descending compare
            // puts the most recently added destination on top.
            sorted.sort((a, b) => (b._id > a._id ? 1 : b._id < a._id ? -1 : 0))
        }

        return sorted
    }, [destinations, category, priceRange, sortBy])

    return (
        <div className="mt-8">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <Select
                    items={categoryOptions}
                    value={category}
                    onValueChange={(value) => setCategory(value ?? null)}
                >
                    <SelectTrigger
                        className={filterTriggerClass}
                        aria-label="Filter by category"
                    >
                        <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                        {categoryOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    items={priceRangeOptions}
                    value={priceRange}
                    onValueChange={(value) => setPriceRange(value ?? null)}
                >
                    <SelectTrigger
                        className={filterTriggerClass}
                        aria-label="Filter by price range"
                    >
                        <SelectValue placeholder="Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                        {priceRangeOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select items={sortOptions} value={sortBy} onValueChange={(value) => setSortBy(value ?? null)}>
                    <SelectTrigger className={filterTriggerClass} aria-label="Sort destinations">
                        <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                        {sortOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <p className="mt-6 text-sm text-gray-500">
                Showing {visibleDestinations.length} destination
                {visibleDestinations.length === 1 ? "" : "s"}
            </p>

            {visibleDestinations.length === 0 ? (
                <div className="mt-6 rounded-lg border border-dashed border-gray-200 px-4 py-12 text-center text-sm text-gray-500">
                    No destinations match your filters.
                </div>
            ) : (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleDestinations.map((destination) => (
                        <DestinationCard key={destination._id} destination={destination} />
                    ))}
                </div>
            )}
        </div>
    )
}
