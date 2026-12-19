export const formatListToText = (formats: string[]): string => {
  const labels = formats.map((format) => format.toUpperCase());

  if (labels.length <= 1) {
    return labels[0] ?? '';
  }

  if (labels.length === 2) {
    return labels.join(' or ');
  }

  return `${labels.slice(0, -1).join(', ')} or ${labels.at(-1)}`;
};
