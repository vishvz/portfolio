import type { MDXComponents } from "mdx/types";

// Required by @next/mdx in the App Router. Post typography lives in the
// `.prose-post` styles in app/globals.css, so no overrides are needed here.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return components;
}
