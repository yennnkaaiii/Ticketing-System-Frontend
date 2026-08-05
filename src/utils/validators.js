export const isRequired = (value) => {
  if (value === null || value === undefined) return 'Wajib diisi';
  if (typeof value === 'string' && value.trim() === '') return 'Wajib diisi';
  return '';
};

export const minLength = (min) => (value) => {
  if (!value) return '';
  return value.length < min ? `Minimal ${min} karakter` : '';
};

export const maxLength = (max) => (value) => {
  if (!value) return '';
  return value.length > max ? `Maksimal ${max} karakter` : '';
};

export const isEmail = (value) => {
  if (!value) return '';
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(value) ? '' : 'Format email tidak valid';
};

// Runs an array of validator functions against a value, returns the first error found
export const runValidators = (value, validators = []) => {
  for (const validate of validators) {
    const error = validate(value);
    if (error) return error;
  }
  return '';
};

// Validates a whole form object against a schema of { field: [validators] }
export const validateForm = (values, schema) => {
  const errors = {};
  Object.keys(schema).forEach((field) => {
    const error = runValidators(values[field], schema[field]);
    if (error) errors[field] = error;
  });
  return errors;
};
