"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, Pencil, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  API_BASE,
  destinationCategories,
  type Destination,
} from "@/lib/destinations"

type FormValues = {
  name: string
  country: string
  category: string
  price: string
  duration: string
  departureDate: string
  imageUrl: string
  description: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

/**
 * Same rules as `add-destination/page.tsx`, so the edit dialog never accepts a
 * package the add form would have rejected.
 */
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) errors.name = "Destination name is required"
  if (!values.country.trim()) errors.country = "Country is required"
  if (!values.category) errors.category = "Please select a category"

  if (!values.price.trim()) {
    errors.price = "Price is required"
  } else if (Number.isNaN(Number(values.price)) || Number(values.price) <= 0) {
    errors.price = "Enter a valid price"
  }

  if (!values.duration.trim()) errors.duration = "Duration is required"
  if (!values.departureDate) errors.departureDate = "Departure date is required"

  if (!values.imageUrl.trim()) {
    errors.imageUrl = "Image URL is required"
  } else {
    try {
      const url = new URL(values.imageUrl.trim())
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.imageUrl = "Enter a valid http(s) URL"
      }
    } catch {
      errors.imageUrl = "Enter a valid URL"
    }
  }

  if (!values.description.trim()) {
    errors.description = "Description is required"
  }

  return errors
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

/** `<input type="date">` only accepts `YYYY-MM-DD`, records may store it otherwise. */
function toDateInputValue(value: string | undefined): string {
  const text = value?.trim()
  if (!text) return ""

  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(text)
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`

  const us = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(text)
  if (us) return `${us[3]}-${us[1]}-${us[2]}`

  const parsed = new Date(text)
  if (Number.isNaN(parsed.getTime())) return ""

  return parsed.toISOString().slice(0, 10)
}

/** Maps the API record onto the form; older records miss fields the form needs. */
function toFormValues(destination: Destination): FormValues {
  return {
    name: destination.name ?? "",
    country: destination.country ?? "",
    category: destination.category ?? "",
    price: String(destination.price ?? ""),
    duration: destination.duration ?? "",
    departureDate: toDateInputValue(destination.departureDate),
    imageUrl: destination.imageUrl ?? "",
    description: destination.description ?? "",
  }
}

export function EditDestinationDialog({ destination }: { destination: Destination }) {
  const router = useRouter()

  const [open, setOpen] = useState(false)
  const [values, setValues] = useState<FormValues>(() => toFormValues(destination))
  const [errors, setErrors] = useState<FormErrors>({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)

    if (nextOpen) {
      // Re-seed from the record so a reopen never shows edits that were discarded
      // (or stale data from before a previous save).
      setValues(toFormValues(destination))
      setErrors({})
      setSaved(false)
      setSubmitError(null)
      return
    }

    setErrors({})
    setSaved(false)
    setSubmitError(null)
  }

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }))
    setSaved(false)
    setSubmitError(null)
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setSubmitError(null)

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSaved(false)
      return
    }

    setSaving(true)

    try {
      const response = await fetch(`${API_BASE}/destination/${destination._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        // Only the form fields: `rating` and `highlights` stay untouched on the server.
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setSaved(true)
      setErrors({})
      // The details page is a server component, so re-render it with the new record.
      router.refresh()
    } catch {
      setSaved(false)
      setSubmitError("Could not save your changes. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="sm">
            <Pencil aria-hidden /> Edit
          </Button>
        }
      />

      <DialogContent className="max-h-[calc(100vh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Destination</DialogTitle>
          <DialogDescription>
            Update the travel package details below, then save your changes.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          {saved ? (
            <div
              role="status"
              className="flex items-center gap-2 rounded-md border border-cyan-600/30 bg-cyan-50 px-3 py-2.5 text-sm text-cyan-700"
            >
              <CheckCircle2 className="size-4 shrink-0" aria-hidden />
              Travel package updated successfully!
            </div>
          ) : null}

          {submitError ? (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
            >
              {submitError}
            </div>
          ) : null}

          <Field id="edit-name" label="Destination Name" error={errors.name}>
            <Input
              id="edit-name"
              placeholder="Bali Paradise"
              value={values.name}
              aria-invalid={Boolean(errors.name) || undefined}
              onChange={(event) => update("name", event.target.value)}
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="edit-country" label="Country" error={errors.country}>
              <Input
                id="edit-country"
                placeholder="Indonesia"
                value={values.country}
                aria-invalid={Boolean(errors.country) || undefined}
                onChange={(event) => update("country", event.target.value)}
              />
            </Field>

            <Field id="edit-category" label="Category" error={errors.category}>
              <Select
                items={destinationCategories}
                value={values.category || null}
                onValueChange={(value) => update("category", value ?? "")}
              >
                <SelectTrigger
                  id="edit-category"
                  className="w-full"
                  aria-invalid={Boolean(errors.category) || undefined}
                >
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {destinationCategories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="edit-price" label="Price (USD)" error={errors.price}>
              <Input
                id="edit-price"
                type="number"
                min={0}
                step="any"
                inputMode="decimal"
                placeholder="e.g., 1299"
                value={values.price}
                aria-invalid={Boolean(errors.price) || undefined}
                onChange={(event) => update("price", event.target.value)}
              />
            </Field>

            <Field id="edit-duration" label="Duration" error={errors.duration}>
              <Input
                id="edit-duration"
                placeholder="e.g., 7 Days/6 Nights"
                value={values.duration}
                aria-invalid={Boolean(errors.duration) || undefined}
                onChange={(event) => update("duration", event.target.value)}
              />
            </Field>
          </div>

          <Field id="edit-departureDate" label="Departure Date" error={errors.departureDate}>
            <Input
              id="edit-departureDate"
              type="date"
              value={values.departureDate}
              aria-invalid={Boolean(errors.departureDate) || undefined}
              onChange={(event) => update("departureDate", event.target.value)}
            />
          </Field>

          <Field id="edit-imageUrl" label="Image URL" error={errors.imageUrl}>
            <Input
              id="edit-imageUrl"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={values.imageUrl}
              aria-invalid={Boolean(errors.imageUrl) || undefined}
              onChange={(event) => update("imageUrl", event.target.value)}
            />
          </Field>

          <Field id="edit-description" label="Description" error={errors.description}>
            <Textarea
              id="edit-description"
              placeholder="Describe the travel experience..."
              className="min-h-24 resize-y"
              value={values.description}
              aria-invalid={Boolean(errors.description) || undefined}
              onChange={(event) => update("description", event.target.value)}
            />
          </Field>

          <DialogFooter>
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              disabled={saving}
              className="bg-cyan-600 text-white hover:bg-cyan-700 focus-visible:border-cyan-600 focus-visible:ring-cyan-600/30"
            >
              <Save aria-hidden />
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
