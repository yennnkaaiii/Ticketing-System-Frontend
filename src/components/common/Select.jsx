import clsx from 'clsx';

export default function Select({
  label,
  error,
  id,
  className,
  required,
  options = [],
  placeholder = 'Pilih...',
  ...rest
}) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="label">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <select
        id={id}
        className={clsx('input', error && 'input-error', className)}
        aria-invalid={Boolean(error)}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
