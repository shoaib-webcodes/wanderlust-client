"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Trash2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { API_BASE } from "@/lib/destinations"

type Props = {
  destinationId: string
  /** Shown in the confirmation copy so the visitor knows exactly what goes away. */
  destinationName?: string
}

export default function DeleteDestinationDialog({ destinationId, destinationName }: Props) {
  const router = useRouter()

  const [open, setOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    // `deleting` is deliberately left alone: a request already in flight keeps
    // the buttons disabled until it settles, so the action can't fire twice.
    if (!nextOpen) setError(null)
  }

  async function handleDelete() {
    setDeleting(true)
    setError(null)

    try {
      const response = await fetch(`${API_BASE}/destination/${destinationId}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setOpen(false)
      // The details page would 404 now, so send the visitor back to the list
      // and make sure it re-reads the API without the deleted record.
      router.push("/destinations")
      router.refresh()
    } catch {
      setError("We couldn't delete this destination. Please try again.")
    } finally {
      setDeleting(false)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-destructive/30 text-destructive hover:border-destructive/40 hover:bg-destructive/5 hover:text-destructive"
          >
            <Trash2 aria-hidden /> Delete
          </Button>
        }
      />

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this destination?</AlertDialogTitle>
          <AlertDialogDescription>
            {destinationName ? (
              <>
                <strong>{destinationName}</strong> will be permanently removed from
                Wanderlust. This action cannot be undone.
              </>
            ) : (
              "This destination will be permanently removed from Wanderlust. This action cannot be undone."
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error ? (
          <p
            role="alert"
            className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
          >
            {error}
          </p>
        ) : null}

        <AlertDialogFooter>
          <AlertDialogCancel type="button" disabled={deleting}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            disabled={deleting}
            onClick={() => void handleDelete()}
            className="bg-destructive text-white hover:bg-destructive/90 focus-visible:border-destructive/40 focus-visible:ring-destructive/20"
          >
            {deleting ? (
              <>
                <Loader2 className="animate-spin" aria-hidden />
                Deleting...
              </>
            ) : (
              "Delete destination"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
