"use client";

import { useId, useState } from "react";
import type { HomeFooter } from "@/types/content/home";

type NewsletterFormProps = {
  newsletter: HomeFooter["newsletter"];
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm({ newsletter }: NewsletterFormProps) {
  const formId = useId();
  const errorId = `${formId}-error`;
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const validate = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return newsletter.emailRequired;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return newsletter.emailInvalid;
    }
    return null;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    const message = validate(email);
    setError(message);
    // No backend hookup — reference endpoint not wired per project rules.
  };

  return (
    <div className="px-4 py-6 md:px-5 md:py-5 lg:p-8">
      <h5 className="text-lg font-semibold leading-snug text-footer-foreground md:text-title-6">
        {newsletter.heading}
      </h5>
      <p className="mt-2 text-sm leading-6 text-footer-foreground md:text-desc">
        {newsletter.body}
      </p>
      <form
        className="mt-4"
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={`${formId}-heading`}
      >
        <h5 id={`${formId}-heading`} className="sr-only">
          {newsletter.heading}
        </h5>
        <div className="flex w-full flex-col gap-2 rounded-[0.875rem] bg-footer p-[0.3125rem] sm:flex-row sm:items-stretch xl:w-[90%]">
          <label className="sr-only" htmlFor={`${formId}-email`}>
            {newsletter.placeholder}
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            name="email"
            autoComplete="email"
            placeholder={newsletter.placeholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (touched) {
                setError(validate(e.target.value));
              }
            }}
            onBlur={() => {
              setTouched(true);
              setError(validate(email));
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className="h-12 min-w-0 flex-1 border-0 bg-transparent px-3 text-base text-footer-foreground placeholder:text-sm placeholder:text-neutral-999 focus:ring-0 focus:outline-none sm:h-[3.75rem] sm:px-4 sm:text-sm"
          />
          <button
            type="submit"
            className="h-12 w-full shrink-0 rounded-[0.875rem] bg-accent px-4 text-center text-base font-medium text-accent-foreground transition-opacity hover:opacity-95 sm:h-[3.75rem] sm:w-auto sm:min-w-[7.5rem] sm:text-sm sm:font-normal xl:w-[11.5625rem] xl:px-0"
          >
            {newsletter.submitLabel}
          </button>
        </div>
        <div className="mb-2 mt-3 min-h-5 md:mb-4">
          {error && touched ? (
            <p id={errorId} className="text-sm leading-5 text-accent" role="alert">
              {error}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}