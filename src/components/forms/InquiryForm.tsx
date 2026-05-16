"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { ApiError, ApiSuccess } from "@/lib/api-response";
import { indianStates } from "@/data/inquiry";
import { cn } from "@/lib/utils";
import { FormAlert } from "./FormAlert";
import { FormField } from "./FormField";
import { SubmitButton } from "./SubmitButton";

type FormStatus = "idle" | "loading" | "success" | "error";

export function InquiryForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    setFieldErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      organization: String(formData.get("organization") ?? ""),
      state: String(formData.get("state") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      requirementDetails: String(formData.get("requirementDetails") ?? ""),
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as ApiSuccess | ApiError;

      if (!response.ok || !result.success) {
        const errorResult = result as ApiError;
        setStatus("error");
        setMessage(errorResult.message ?? "Submission failed.");
        if (errorResult.errors) {
          setFieldErrors(errorResult.errors);
        }
        return;
      }

      setStatus("success");
      setMessage(result.message);
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-surface mx-auto max-w-3xl rounded-2xl border border-white/70 p-6 shadow-premium-lg sm:p-8"
    >
      <h3 className="text-xl font-semibold text-navy sm:text-2xl">
        Send an Inquiry
      </h3>
      <p className="mt-2 text-sm text-foreground-muted">
        Share your campaign requirements and our team will respond promptly.
      </p>

      {status === "success" && (
        <div className="mt-6">
          <FormAlert type="success" message={message} />
        </div>
      )}

      {status === "error" && message && (
        <div className="mt-6">
          <FormAlert type="error" message={message} />
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="fullName" label="Full Name" error={fieldErrors.fullName}>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              className={cn("form-input", fieldErrors.fullName && "form-input-error")}
              placeholder="Your full name"
              disabled={status === "loading"}
            />
          </FormField>

          <FormField
            id="organization"
            label="Organization"
            error={fieldErrors.organization}
          >
            <input
              id="organization"
              name="organization"
              type="text"
              className={cn(
                "form-input",
                fieldErrors.organization && "form-input-error",
              )}
              placeholder="Party / organization name"
              disabled={status === "loading"}
            />
          </FormField>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="state" label="State" error={fieldErrors.state}>
            <select
              id="state"
              name="state"
              defaultValue=""
              className={cn(
                "form-input appearance-none",
                fieldErrors.state && "form-input-error",
              )}
              disabled={status === "loading"}
            >
              <option value="" disabled>
                Select state
              </option>
              {indianStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="email" label="Email" error={fieldErrors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className={cn("form-input", fieldErrors.email && "form-input-error")}
              placeholder="you@example.com"
              disabled={status === "loading"}
            />
          </FormField>
        </div>

        <FormField id="phone" label="Phone" error={fieldErrors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={cn("form-input", fieldErrors.phone && "form-input-error")}
            placeholder="+91 98765 43210"
            disabled={status === "loading"}
          />
        </FormField>

        <FormField
          id="requirementDetails"
          label="Requirement Details"
          error={fieldErrors.requirementDetails}
        >
          <textarea
            id="requirementDetails"
            name="requirementDetails"
            rows={5}
            className={cn(
              "form-input resize-y min-h-[120px]",
              fieldErrors.requirementDetails && "form-input-error",
            )}
            placeholder="Describe your campaign goals, timeline, constituency, and scope of support needed…"
            disabled={status === "loading"}
          />
        </FormField>

        <div className="pt-2">
          <SubmitButton isLoading={status === "loading"}>
            Submit Inquiry
          </SubmitButton>
        </div>
      </form>
    </motion.div>
  );
}
