export const tokens = {
  colorPrimary: '#262626',
  colorPrimaryDark: '#e8e8e8',
  colorInfo: '#262626',
  borderRadius: 8,
  fontFamily:
    '"Inter Variable", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyMono:
    '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
} as const;

export type Tokens = typeof tokens;