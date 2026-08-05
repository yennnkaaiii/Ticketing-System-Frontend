// Deep case-conversion helpers used by axiosClient to bridge the gap
// between the backend (plain snake_case JSON, no aliasing) and the rest of
// this frontend (written expecting camelCase, matching normal JS/React
// convention). This lets every component/slice/api file be written in
// camelCase while staying wire-compatible with the real backend - without
// having to touch the backend itself.

function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    !(value instanceof Date) &&
    !(value instanceof File) &&
    !(value instanceof Blob) &&
    !(typeof FormData !== 'undefined' && value instanceof FormData)
  );
}

export function snakeToCamel(str) {
  return str.replace(/_([a-z0-9])/g, (_, char) => char.toUpperCase());
}

export function camelToSnake(str) {
  return str.replace(/[A-Z]/g, (char) => `_${char.toLowerCase()}`);
}

function deepMapKeys(value, mapper) {
  if (Array.isArray(value)) {
    return value.map((item) => deepMapKeys(item, mapper));
  }
  if (isPlainObject(value)) {
    const result = {};
    for (const key of Object.keys(value)) {
      result[mapper(key)] = deepMapKeys(value[key], mapper);
    }
    return result;
  }
  return value;
}

export const deepSnakeToCamel = (value) => deepMapKeys(value, snakeToCamel);
export const deepCamelToSnake = (value) => deepMapKeys(value, camelToSnake);
