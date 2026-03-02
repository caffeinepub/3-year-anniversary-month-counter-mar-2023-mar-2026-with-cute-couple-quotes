/**
 * Share link utilities for copying the current URL to clipboard
 * with feature detection and fallback support.
 */

export interface ShareResult {
  success: boolean;
  message: string;
  url?: string;
}

/**
 * Attempts to copy the current page URL to the clipboard.
 * Returns a result object with success status, message, and URL for fallback.
 */
export async function copyCurrentUrl(): Promise<ShareResult> {
  const url = window.location.href;

  // Check if clipboard API is available
  if (!navigator.clipboard) {
    return {
      success: false,
      message: 'Clipboard not supported. Please copy the URL manually:',
      url,
    };
  }

  try {
    await navigator.clipboard.writeText(url);
    return {
      success: true,
      message: 'Link copied to clipboard!',
      url,
    };
  } catch (error) {
    return {
      success: false,
      message: 'Failed to copy. Please copy the URL manually:',
      url,
    };
  }
}
