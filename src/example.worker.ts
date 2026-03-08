// Example Web Worker — imported in App.tsx via '?worker' suffix.
// Receives any message and replies with a confirmation string.
self.onmessage = (e: MessageEvent<string>) => {
  self.postMessage(`worker received: "${e.data}"`)
}
