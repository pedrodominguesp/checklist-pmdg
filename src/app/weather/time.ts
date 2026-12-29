/** How long ago, as the screen says it. */
export function ago(time: number): string {
  const minutes = Math.max(0, Math.round((Date.now() - time) / 6e4));
  if (minutes < 60) return `há ${minutes} min`;
  if (minutes < 2880) return `há ${Math.round(minutes / 60)} h`;
  return `há ${Math.round(minutes / 1440)} dias`;
}

export function utc(time: number): string {
  const text = new Date(time).toLocaleString('pt-BR', {
    timeZone: 'UTC',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${text.replace(',', '')}Z`;
}
