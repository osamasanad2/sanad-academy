import type { InputHTMLAttributes } from "react";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  helperText?: string;
  errorMessage?: string;
};

export function Input({
  id,
  label,
  helperText,
  errorMessage,
  className = "",
  ...props
}: InputProps) {
  const descriptionIds = [
    helperText && `${id}-helper`,
    errorMessage && `${id}-error`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium text-foreground" htmlFor={id}>
        {label}
      </label>
      <input
        aria-describedby={descriptionIds || undefined}
        aria-invalid={Boolean(errorMessage)}
        className={`min-h-11 w-full rounded-md border border-border bg-surface px-3 py-2 text-foreground outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
        id={id}
        {...props}
      />
      {helperText && (
        <p className="text-sm text-muted" id={`${id}-helper`}>
          {helperText}
        </p>
      )}
      {errorMessage && (
        <p className="text-sm text-red-700" id={`${id}-error`} role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
