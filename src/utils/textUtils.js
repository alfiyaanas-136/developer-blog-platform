
export function truncateText(text, maxLength = 120) {
  if (!text) return '';

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trimEnd()}...`;
}

export function getReadingTime(minutes) {
  if (!minutes || minutes <= 0) {
    return 'Less than 1 min read';
  }

  return `${minutes} min read`;
}
