"use client"

import React, { useState } from "react"
import { CheckCircle2, PackagePlus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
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
import { destinationCategories } from "@/lib/destinations"

type FormValues = {
    name: string;
    country: string;
    category: string;
    price: string;
    duration: string;
    departureDate: string;
    imageUrl: string;
    description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
    name: "",
    country: "",
    category: "",
    price: "",
    duration: "",
    departureDate: "",
    imageUrl: "",
    description: "",
};

function validate(values: FormValues): FormErrors {
    const errors: FormErrors = {};

    if (!values.name.trim()) errors.name = "Destination name is required";
    if (!values.country.trim()) errors.country = "Country is required";
    if (!values.category) errors.category = "Please select a category";

    if (!values.price.trim()) {
        errors.price = "Price is required";
    } else if (Number.isNaN(Number(values.price)) || Number(values.price) <= 0) {
        errors.price = "Enter a valid price";
    }

    if (!values.duration.trim()) errors.duration = "Duration is required";
    if (!values.departureDate) errors.departureDate = "Departure date is required";

    if (!values.imageUrl.trim()) {
        errors.imageUrl = "Image URL is required";
    } else {
        try {
            const url = new URL(values.imageUrl.trim());
            if (url.protocol !== "http:" && url.protocol !== "https:") {
                errors.imageUrl = "Enter a valid http(s) URL";
            }
        } catch {
            errors.imageUrl = "Enter a valid URL";
        }
    }

    if (!values.description.trim()) {
        errors.description = "Description is required";
    }

    return errors;
}

function Field({
    id,
    label,
    error,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    children: React.ReactNode;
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
    );
}

export default function AddDestinationPage() {
    const [values, setValues] = useState<FormValues>(initialValues);
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
        setValues((current) => ({ ...current, [key]: value }));
        setSubmitted(false);
        setSubmitError(null);
        setErrors((current) => {
            if (!current[key]) return current;
            const next = { ...current };
            delete next[key];
            return next;
        });
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setSubmitError(null);

        const nextErrors = validate(values);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            setSubmitted(false);
            return;
        }

        try {
            const res = await fetch("http://localhost:8000/add-destination", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(values),
            });

            if (!res.ok) {
                throw new Error(`Request failed with status ${res.status}`);
            }

            setValues(initialValues);
            setErrors({});
            setSubmitted(true);
            //console.log(values);
        } catch {
            setSubmitted(false);
            setSubmitError("Could not add the travel package. Please try again.");
        }
    }

    function handleCancel() {
        setValues(initialValues);
        setErrors({});
        setSubmitted(false);
        setSubmitError(null);
    }

    return (
        <main className="flex-1 px-4 py-10 md:px-8">
            <h1 className="text-4xl font-light tracking-tight md:text-5xl">
                Add New Travel Package
            </h1>

            <Card className="mx-auto mt-8 max-w-2xl">
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    <CardContent className="gap-4">
                        {submitted ? (
                            <div
                                role="status"
                                className="flex items-center gap-2 rounded-md border border-cyan-600/30 bg-cyan-50 px-3 py-2.5 text-sm text-cyan-700"
                            >
                                <CheckCircle2 className="size-4 shrink-0" aria-hidden />
                                Travel package added successfully!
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

                        <Field id="name" label="Destination Name" error={errors.name}>
                            <Input
                                id="name"
                                placeholder="Bali Paradise"
                                value={values.name}
                                aria-invalid={Boolean(errors.name) || undefined}
                                onChange={(event) => update("name", event.target.value)}
                            />
                        </Field>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field id="country" label="Country" error={errors.country}>
                                <Input
                                    id="country"
                                    placeholder="Indonesia"
                                    value={values.country}
                                    aria-invalid={Boolean(errors.country) || undefined}
                                    onChange={(event) => update("country", event.target.value)}
                                />
                            </Field>

                            <Field id="category" label="Category" error={errors.category}>
                                <Select
                                    items={destinationCategories}
                                    value={values.category || null}
                                    onValueChange={(value) => update("category", value ?? "")}
                                >
                                    <SelectTrigger
                                        id="category"
                                        className="w-full"
                                        aria-invalid={Boolean(errors.category) || undefined}
                                    >
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {destinationCategories.map((category) => (
                                            <SelectItem
                                                key={category.value}
                                                value={category.value}
                                            >
                                                {category.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </Field>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field id="price" label="Price (USD)" error={errors.price}>
                                <Input
                                    id="price"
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

                            <Field id="duration" label="Duration" error={errors.duration}>
                                <Input
                                    id="duration"
                                    placeholder="e.g., 7 Days/6 Nights"
                                    value={values.duration}
                                    aria-invalid={Boolean(errors.duration) || undefined}
                                    onChange={(event) => update("duration", event.target.value)}
                                />
                            </Field>
                        </div>

                        <Field
                            id="departureDate"
                            label="Departure Date"
                            error={errors.departureDate}
                        >
                            <Input
                                id="departureDate"
                                type="date"
                                placeholder="mm/dd/yyyy"
                                value={values.departureDate}
                                aria-invalid={Boolean(errors.departureDate) || undefined}
                                onChange={(event) =>
                                    update("departureDate", event.target.value)
                                }
                            />
                        </Field>

                        <Field id="imageUrl" label="Image URL" error={errors.imageUrl}>
                            <Input
                                id="imageUrl"
                                type="url"
                                placeholder="https://example.com/image.jpg"
                                value={values.imageUrl}
                                aria-invalid={Boolean(errors.imageUrl) || undefined}
                                onChange={(event) => update("imageUrl", event.target.value)}
                            />
                        </Field>

                        <Field id="description" label="Description" error={errors.description}>
                            <Textarea
                                id="description"
                                placeholder="Describe the travel experience..."
                                className="min-h-24 resize-y"
                                value={values.description}
                                aria-invalid={Boolean(errors.description) || undefined}
                                onChange={(event) =>
                                    update("description", event.target.value)
                                }
                            />
                        </Field>
                    </CardContent>

                    <CardFooter className="justify-end gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            onClick={handleCancel}
                            className="border-destructive/30 text-destructive hover:border-destructive/40 hover:bg-destructive/5 hover:text-destructive"
                        >
                            <X aria-hidden />
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            size="lg"
                            className="bg-cyan-600 text-white hover:bg-cyan-700 focus-visible:border-cyan-600 focus-visible:ring-cyan-600/30"
                        >
                            <PackagePlus aria-hidden />
                            Add Travel Package
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </main>
    );
}
