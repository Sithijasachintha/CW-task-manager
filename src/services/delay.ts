/** Short pause so loading and saving are visible, as they would be with a real API. */
export const SIMULATED_DELAY_MS = 250;

export function simulatedDelay(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, SIMULATED_DELAY_MS);
  });
}
