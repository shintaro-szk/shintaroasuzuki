// Post dates are plain YYYY-MM-DD values, so they are formatted in UTC to stay on the same day everywhere.
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}
