/** Files imported as text with `with { loader: 'text' }` (used by tests only). */
declare module '*.html' {
  const content: string;
  export default content;
}

declare module '*.json' {
  const content: string;
  export default content;
}
