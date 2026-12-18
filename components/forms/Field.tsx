import type { ReactNode } from "react";

const control =
  "mt-2 min-h-[var(--tap-min)] w-full rounded-button border border-ink-600 " +
  "bg-white px-3 py-2 text-base text-ink-900 " +
  "aria-[invalid=true]:border-2 aria-[invalid=true]:border-error";

export function FieldWrap({
  id,
  label,
  hint,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-ink-900">
        {label}
        {required && (
          <>
            {" "}
            <span className="text-clay-700" aria-hidden="true">
              *
            </span>
            <span className="sr-only">(required)</span>
          </>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 mb-0 text-sm text-ink-600">
          {hint}
        </p>
      )}
      {children}
      {/* The error is tied to the input with aria-describedby, and is
          plain text rather than colour alone. */}
      {error && (
        <p id={`${id}-error`} className="mt-2 mb-0 font-semibold text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  id,
  name,
  label,
  type = "text",
  hint,
  error,
  required,
  defaultValue,
  autoComplete,
  inputMode,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  defaultValue?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
}) {
  return (
    <FieldWrap id={id} label={label} hint={hint} error={error} required={required}>
      <input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
          undefined
        }
        className={control}
      />
    </FieldWrap>
  );
}

export function TextArea({
  id,
  name,
  label,
  hint,
  error,
  required,
  rows = 6,
}: {
  id: string;
  name: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  rows?: number;
}) {
  return (
    <FieldWrap id={id} label={label} hint={hint} error={error} required={required}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
          undefined
        }
        className={control}
      />
    </FieldWrap>
  );
}

export function SelectField({
  id,
  name,
  label,
  options,
  hint,
  error,
  required,
  defaultValue,
}: {
  id: string;
  name: string;
  label: string;
  options: readonly { value: string; label: string }[];
  hint?: string;
  error?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <FieldWrap id={id} label={label} hint={hint} error={error} required={required}>
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
          undefined
        }
        className={control}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldWrap>
  );
}

export function CheckboxField({
  id,
  name,
  label,
  error,
}: {
  id: string;
  name: string;
  label: ReactNode;
  error?: string;
}) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-6 w-6 shrink-0 accent-navy-700"
        />
        <label htmlFor={id} className="text-ink-900">
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 mb-0 font-semibold text-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Invisible to people, catnip to bots. Not display:none — some bots skip that. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
      <label htmlFor="company">Company (leave blank)</label>
      <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
