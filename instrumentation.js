export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startCollectorLoop } = await import("./lib/store.mjs");
    startCollectorLoop();
  }
}
