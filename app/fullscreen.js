// Phones: drop the browser bars so the invitation feels like an app. iPhone Safari
// has no fullscreen for pages, so there it simply stays as it is.
export function goFullscreen() {
  const el = document.documentElement;
  if (!matchMedia("(pointer: coarse)").matches || document.fullscreenElement) return;
  el.requestFullscreen?.({ navigationUI: "hide" })?.catch(() => {});
}
