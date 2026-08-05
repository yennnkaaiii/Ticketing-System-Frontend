import clsx from 'clsx';

export default function Textarea({ label, error, id, className, required, rows = 4, ...rest }) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="label">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        className={clsx('input resize-none', error && 'input-error', className)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
