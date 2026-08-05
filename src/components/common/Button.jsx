import clsx from 'clsx';
import Spinner from './Spinner';

const VARIANT_CLASS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  danger: 'btn-danger',
  ghost: 'btn-ghost',
};

export default function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  type = 'button',
  className,
  icon: Icon,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={clsx(VARIANT_CLASS[variant], className)}
      {...rest}
    >
      {loading && <Spinner size={16} className="text-current" />}
      {!loading && Icon && <Icon size={16} />}
      {children}
    </button>
  );
}
