export function formatLanguagesPreview(languages: string[]): string {
  if (languages.length === 0) return "Unknown";
	if (languages.length === 1) return languages[0];

  return `${languages[0]}, ...`;
}
