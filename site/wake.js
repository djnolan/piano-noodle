/**
 * Keep the screen on until the returned function is called.
 *
 * The browser drops the lock whenever the page is hidden, and some refuse it
 * until the page has been tapped, so ask again at both moments. `onChange` is
 * told the outcome: "awake", "needs-tap", or "refused" if a tap didn't help
 * (for example in low power mode).
 */
export function keepAwake(onChange) {
  if (!("wakeLock" in navigator)) return () => {};
  let lock = null;
  let asking = false;
  let stopped = false;

  async function ask(event) {
    if (stopped || asking || (lock && !lock.released) || document.visibilityState !== "visible") return;
    asking = true;
    try {
      const granted = await navigator.wakeLock.request("screen");
      if (stopped) granted.release();
      else {
        lock = granted;
        onChange("awake");
      }
    } catch {
      if (!stopped) onChange(event?.type === "click" ? "refused" : "needs-tap");
    } finally {
      asking = false;
    }
  }

  document.addEventListener("visibilitychange", ask);
  document.addEventListener("click", ask);
  ask();

  return () => {
    stopped = true;
    document.removeEventListener("visibilitychange", ask);
    document.removeEventListener("click", ask);
    lock?.release();
  };
}
