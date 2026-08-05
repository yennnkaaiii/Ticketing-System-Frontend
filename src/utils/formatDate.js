import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

export const formatDate = (dateStr, pattern = 'dd MMM yyyy, HH:mm') => {
  if (!dateStr) return '-';
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
    return format(date, pattern, { locale: id });
  } catch {
    return '-';
  }
};

export const formatRelativeTime = (dateStr) => {
  if (!dateStr) return '-';
  try {
    const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
    return formatDistanceToNow(date, { addSuffix: true, locale: id });
  } catch {
    return '-';
  }
};
