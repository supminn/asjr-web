/** Normalize Storyblok single-blok fields (object or one-element array). */
export function oneBlok<T extends { component?: string }>(
  val: T | T[] | null | undefined
): T | null {
  if (val == null) return null;
  if (Array.isArray(val)) return (val[0] as T) ?? null;
  return val;
}

export function truthyAttr(v: unknown): boolean {
  return v === true || v === 1 || v === 'true';
}
