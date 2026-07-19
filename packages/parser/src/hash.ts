/**
 * Fast non-cryptographic content hash (FNV-1a, 32-bit) for memoization.
 * ponytail: not collision-safe for adversarial input; upgrade to a crypto
 * hash if hashes are ever used for security or persisted cache keys.
 */
export function contentHash(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}
