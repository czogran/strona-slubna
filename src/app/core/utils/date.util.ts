const DATE_FORMATTER = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const TIME_FORMATTER = new Intl.DateTimeFormat('pl-PL', {
  hour: '2-digit',
  minute: '2-digit',
});

/**
 * Formatuje datę ślubu po polsku. Gdy w dacie ISO podano godzinę (np. "2027-04-17T15:00:00"),
 * dołącza ją do wyniku ("17 kwietnia 2027, godz. 15:00"). Gdy data nie jest ustawiona
 * lub jest błędna, zwraca tekst zapasowy (np. "Data ślubu wkrótce").
 */
export function formatWeddingDate(date: string | null, fallback: string): string {
  if (!date) {
    return fallback;
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return fallback;
  }

  const dateText = DATE_FORMATTER.format(parsed);
  const hasTime = /\d{2}:\d{2}/.test(date);

  return hasTime ? `${dateText}, godz. ${TIME_FORMATTER.format(parsed)}` : dateText;
}
