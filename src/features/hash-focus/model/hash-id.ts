/**
 * The id a hash points at. A stray % makes a hash that can't be decoded, like
 * #100%, so that one is used as it's written.
 */
export function hashId(hash: string) {
  const id = hash.slice(1);

  try {
    return decodeURIComponent(id);
  } catch {
    return id;
  }
}
