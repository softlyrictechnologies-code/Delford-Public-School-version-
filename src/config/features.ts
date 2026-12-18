export const FEATURES = {
  '/admin': false, // Admin Portal: built but disabled until the backend is ready
} as const;

export type FeatureKey = keyof typeof FEATURES;

/**
 * Checks whether a feature-flagged route is enabled.
 * Any route not explicitly listed in FEATURES defaults to enabled.
 */
export function isEnabled(path: string): boolean {
  const normalized = path.split('#')[0].split('?')[0];
  for (const [flagPath, enabled] of Object.entries(FEATURES)) {
    if (
      normalized === flagPath ||
      normalized.startsWith(`${flagPath}/`)
    ) {
      return enabled;
    }
  }
  return true;
}
