export async function getInitials(name) {
  if (!name) return '';
  return name
    .split(' ')
    .filter(word => word) // Filter out any empty strings
    .map(word => word[0].toLowerCase())
    .join('');
}