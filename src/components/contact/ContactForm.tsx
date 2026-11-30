"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  facilitySizeOptions,
  locationOptions,
  projectSqFtOptions,
  serviceInterestOptions,
} from "@/data/contact";
import { DEMO_FORM_SUCCESS } from "@/lib/demo";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  hasProjectDetails: "Yes" | "No" | "";
  street: string;
  street2: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  locations: string;
  services: string[];
  projectSqFt: string;
  facilitySize: string;
  companyWebsite: string; // honeypot
};

type FormErrors = Partial<Record<keyof FormState | "services", string>>;

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
  hasProjectDetails: "",
  street: "",
  street2: "",
  city: "",
  state: "",
  zip: "",
  phone: "",
  locations: "",
  services: [],
  projectSqFt: "",
  facilitySize: "",
  companyWebsite: "",
};

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.firstName.trim()) errors.firstName = "First name is required.";
  if (!values.lastName.trim()) errors.lastName = "Last name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!validateEmail(values.email))
    errors.email = "Enter a valid email address.";
  if (!values.phone.trim()) {
    errors.phone = "Phone is required.";
  } else if (values.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!values.street.trim()) errors.street = "Street address is required.";
  if (!values.city.trim()) errors.city = "City is required.";
  if (!values.state.trim()) errors.state = "State is required.";
  if (!values.zip.trim()) errors.zip = "ZIP / postal code is required.";
  if (values.services.length === 0)
    errors.services = "Select at least one service.";

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-body-sm text-red-700" role="alert">
      {message}
    </p>
  );
}

const fieldClass =
  "mt-2 w-full border border-ink-950/15 bg-white px-4 py-3 text-body text-ink-950 outline-none transition-colors placeholder:text-ink-400 focus:border-rle-cyan";

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const showProjectDetails = values.hasProjectDetails === "Yes";

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function toggleService(option: string) {
    setValues((prev) => {
      const exists = prev.services.includes(option);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((item) => item !== option)
          : [...prev.services, option],
      };
    });
    setErrors((prev) => ({ ...prev, services: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Honeypot — silently ignore bots
    if (values.companyWebsite.trim()) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    // Demonstration only — no network submission
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-ink-950/10 bg-white p-8 md:p-10">
        <div className="mb-4 flex items-center gap-3">
          <span className="accent-mark" aria-hidden />
          <span className="text-label text-ink-500">Demonstration only</span>
        </div>
        <h2 className="text-display-md text-ink-950">Demo submission blocked</h2>
        <p className="mt-4 text-body text-ink-600">
          Thanks, {values.firstName}. {DEMO_FORM_SUCCESS}
        </p>
        <p className="mt-4 text-body text-ink-600">
          No email was sent and no data was submitted to resourcele.com or any
          production service.
        </p>
        <p className="mt-4 text-body text-ink-600">
          For a real conversation with RLE, call{" "}
          <a href="tel:8445712667" className="text-ink-950 underline">
            (844) 571-2667
          </a>{" "}
          or email{" "}
          <a
            href="mailto:info@resourcele.com"
            className="text-ink-950 underline"
          >
            info@resourcele.com
          </a>
          .
        </p>
        <Button
          type="button"
          variant="inverse"
          className="mt-8"
          onClick={() => {
            setValues(initialState);
            setErrors({});
            setSubmitted(false);
          }}
        >
          Reset form
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-ink-950/10 bg-white p-8 md:p-10"
    >
      <div className="mb-8 border-b border-ink-950/10 pb-6">
        <p className="text-label text-ink-500">Project inquiry</p>
        <p className="mt-3 text-body-sm text-ink-600">
          Interactive demonstration with client-side validation. Submissions are
          not emailed or connected to production systems.
        </p>
      </div>

      {/* Honeypot */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(e) => update("companyWebsite", e.target.value)}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="text-body-sm font-semibold text-ink-800">
            First Name <span className="text-rle-cyan">*</span>
          </label>
          <input
            id="firstName"
            className={cn(fieldClass, errors.firstName && "border-red-600")}
            value={values.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
          />
          <FieldError id="firstName-error" message={errors.firstName} />
        </div>
        <div>
          <label htmlFor="lastName" className="text-body-sm font-semibold text-ink-800">
            Last Name <span className="text-rle-cyan">*</span>
          </label>
          <input
            id="lastName"
            className={cn(fieldClass, errors.lastName && "border-red-600")}
            value={values.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            autoComplete="family-name"
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
          />
          <FieldError id="lastName-error" message={errors.lastName} />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="email" className="text-body-sm font-semibold text-ink-800">
          Email <span className="text-rle-cyan">*</span>
        </label>
        <input
          id="email"
          type="email"
          className={cn(fieldClass, errors.email && "border-red-600")}
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        <FieldError id="email-error" message={errors.email} />
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="text-body-sm font-semibold text-ink-800">
          Your Message
        </label>
        <textarea
          id="message"
          rows={4}
          className={fieldClass}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
        />
      </div>

      <fieldset className="mt-6">
        <legend className="text-body-sm font-semibold text-ink-800">
          Do you have project details?
        </legend>
        <div className="mt-3 flex gap-6">
          {(["Yes", "No"] as const).map((option) => (
            <label key={option} className="inline-flex items-center gap-2 text-body text-ink-700">
              <input
                type="radio"
                name="hasProjectDetails"
                value={option}
                checked={values.hasProjectDetails === option}
                onChange={() => update("hasProjectDetails", option)}
                className="size-4 accent-[var(--rle-cyan)]"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      {showProjectDetails && (
        <div className="mt-8 border border-ink-950/10 bg-offwhite-50 p-6">
          <p className="text-label text-ink-500">Tell Us About Your Project</p>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="locations" className="text-body-sm font-semibold text-ink-800">
                How Many Locations
              </label>
              <select
                id="locations"
                className={fieldClass}
                value={values.locations}
                onChange={(e) => update("locations", e.target.value)}
              >
                <option value="">Select…</option>
                {locationOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="projectSqFt" className="text-body-sm font-semibold text-ink-800">
                Total project SQ FT
              </label>
              <select
                id="projectSqFt"
                className={fieldClass}
                value={values.projectSqFt}
                onChange={(e) => update("projectSqFt", e.target.value)}
              >
                <option value="">Select…</option>
                {projectSqFtOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="facilitySize" className="text-body-sm font-semibold text-ink-800">
                Facility Size
              </label>
              <select
                id="facilitySize"
                className={fieldClass}
                value={values.facilitySize}
                onChange={(e) => update("facilitySize", e.target.value)}
              >
                <option value="">Select…</option>
                {facilitySizeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <fieldset className="mt-8">
        <legend className="text-body-sm font-semibold text-ink-800">
          Address <span className="text-rle-cyan">*</span>
        </legend>
        <div className="mt-3 space-y-4">
          <div>
            <label htmlFor="street" className="sr-only">
              Street Address
            </label>
            <input
              id="street"
              placeholder="Street Address"
              className={cn(fieldClass, "mt-0", errors.street && "border-red-600")}
              value={values.street}
              onChange={(e) => update("street", e.target.value)}
              autoComplete="address-line1"
              aria-invalid={Boolean(errors.street)}
              aria-describedby={errors.street ? "street-error" : undefined}
            />
            <FieldError id="street-error" message={errors.street} />
          </div>
          <div>
            <label htmlFor="street2" className="sr-only">
              Address Line 2
            </label>
            <input
              id="street2"
              placeholder="Address Line 2"
              className={cn(fieldClass, "mt-0")}
              value={values.street2}
              onChange={(e) => update("street2", e.target.value)}
              autoComplete="address-line2"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="city" className="sr-only">
                City
              </label>
              <input
                id="city"
                placeholder="City"
                className={cn(fieldClass, "mt-0", errors.city && "border-red-600")}
                value={values.city}
                onChange={(e) => update("city", e.target.value)}
                autoComplete="address-level2"
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? "city-error" : undefined}
              />
              <FieldError id="city-error" message={errors.city} />
            </div>
            <div>
              <label htmlFor="state" className="sr-only">
                State
              </label>
              <input
                id="state"
                placeholder="State / Province"
                className={cn(fieldClass, "mt-0", errors.state && "border-red-600")}
                value={values.state}
                onChange={(e) => update("state", e.target.value)}
                autoComplete="address-level1"
                aria-invalid={Boolean(errors.state)}
                aria-describedby={errors.state ? "state-error" : undefined}
              />
              <FieldError id="state-error" message={errors.state} />
            </div>
            <div>
              <label htmlFor="zip" className="sr-only">
                ZIP
              </label>
              <input
                id="zip"
                placeholder="ZIP / Postal Code"
                className={cn(fieldClass, "mt-0", errors.zip && "border-red-600")}
                value={values.zip}
                onChange={(e) => update("zip", e.target.value)}
                autoComplete="postal-code"
                aria-invalid={Boolean(errors.zip)}
                aria-describedby={errors.zip ? "zip-error" : undefined}
              />
              <FieldError id="zip-error" message={errors.zip} />
            </div>
          </div>
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="phone" className="text-body-sm font-semibold text-ink-800">
          Phone <span className="text-rle-cyan">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          className={cn(fieldClass, errors.phone && "border-red-600")}
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        <FieldError id="phone-error" message={errors.phone} />
      </div>

      <fieldset className="mt-8" aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className="text-body-sm font-semibold text-ink-800">
          Services <span className="text-rle-cyan">*</span>
        </legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {serviceInterestOptions.map((option) => (
            <label
              key={option}
              className="flex items-start gap-3 border border-ink-950/10 px-4 py-3 text-body-sm text-ink-700 transition-colors hover:border-ink-950/25"
            >
              <input
                type="checkbox"
                checked={values.services.includes(option)}
                onChange={() => toggleService(option)}
                className="mt-0.5 size-4 accent-[var(--rle-cyan)]"
              />
              {option}
            </label>
          ))}
        </div>
        <FieldError id="services-error" message={errors.services} />
      </fieldset>

      <div className="mt-10 flex flex-col gap-4 border-t border-ink-950/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-body-sm text-ink-500">
          Required fields marked <span className="text-rle-cyan">*</span>
        </p>
        <Button type="submit" variant="accent" size="lg" disabled={submitting}>
          {submitting ? "Validating…" : "Submit"}
        </Button>
      </div>
    </form>
  );
}
