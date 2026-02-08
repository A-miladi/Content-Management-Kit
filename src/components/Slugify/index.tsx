export function Slugify(text: string): string {
  return text
    .trim() // Remove leading and trailing spaces
    .toLowerCase() // Convert to lowercase
    .replace(/\s+/g, '-'); // Replace spaces with '-'
}
