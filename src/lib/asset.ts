/** Prefixes a public path with the base path, so the deck works on GitHub Pages and locally. */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

/** True in the one-file HTML build, where the print view lives at #print instead of /print. */
export const isSingleFile = Boolean(process.env.NEXT_PUBLIC_SINGLE_FILE);

export const printHref = isSingleFile ? "#print" : asset("/print/");
