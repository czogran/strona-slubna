const DATE_FORMATTER = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/**
 * Formatuje datę ślubu po polsku. Gdy data nie jest ustawiona lub jest błędna,
 * zwraca tekst zapasowy (np. "Data ślubu wkrótce").
 */
export function formatWeddingDate(date: string | null, fallback: string): string {
  if (!date) {
    return fallback;
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return fallback;
  }

  return DATE_FORMATTER.format(parsed);
}
