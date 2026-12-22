// The phone's back button closes what is open, one layer at a time, instead of leaving the page.
const layers = []
export function opened(close) {
  layers.push(close)
  try {
    history.scrollRestoration = 'manual' // the street stays where it is
    history.pushState({ layers: layers.length }, '')
  } catch { /* a frame without history: the buttons still work */ }
}
// Closed from the page itself: take its step out of the history too.
export function closed(close) {
  const at = layers.lastIndexOf(close)
  if (at < 0) return
  const steps = layers.length - at
  layers.length = at
  try { if (history.state?.layers) history.go(-steps) } catch { /* as above */ }
}
addEventListener('popstate', () => {
  const depth = history.state?.layers ?? 0
  while (layers.length > depth) layers.pop()()
  if (!depth) try { history.scrollRestoration = 'auto' } catch { /* as above */ }
})
// After a reload nothing is open, so nothing is left to close.
try { if (history.state?.layers) history.replaceState(null, '') } catch { /* as above */ }
