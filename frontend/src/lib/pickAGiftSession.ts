/**
 * Session-scoped spin tracking for the Pick a Gift wheel.
 * Uses sessionStorage to persist spins within the same browser session.
 */

const STORAGE_KEY = 'pickAGiftSpins';
const INITIAL_SPINS = 2;

export function getSpinsRemaining(): number {
  if (typeof window === 'undefined') return INITIAL_SPINS;
  
  const stored = sessionStorage.getItem(STORAGE_KEY);
  if (stored === null) {
    sessionStorage.setItem(STORAGE_KEY, String(INITIAL_SPINS));
    return INITIAL_SPINS;
  }
  
  return parseInt(stored, 10);
}

export function decrementSpin(): number {
  const current = getSpinsRemaining();
  const newValue = Math.max(0, current - 1);
  sessionStorage.setItem(STORAGE_KEY, String(newValue));
  return newValue;
}

export function resetSpins(): void {
  sessionStorage.setItem(STORAGE_KEY, String(INITIAL_SPINS));
}
