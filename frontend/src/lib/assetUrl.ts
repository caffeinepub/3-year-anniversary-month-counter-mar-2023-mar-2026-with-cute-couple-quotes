/**
 * Resolves public asset URLs safely for production/IC hosting.
 * Ensures assets load correctly when served from an IC asset canister.
 */
export function assetUrl(path: string): string {
  // Remove leading './' if present
  const cleanPath = path.startsWith('./') ? path.slice(2) : path;
  
  // Return absolute-from-base URL (works in both dev and production)
  return `/${cleanPath}`;
}
