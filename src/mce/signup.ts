/** Who registered on this device: greets them, and ties the map to their registration. */
export type Signup = { id: string; name: string };

const KEY = "mce:signup";

export function rememberSignup(id: string, fullName: string) {
  const first = fullName.trim().split(/\s+/)[0] ?? "";
  try {
    localStorage.setItem(KEY, JSON.stringify({ id, name: first.charAt(0).toUpperCase() + first.slice(1) } satisfies Signup));
  } catch {
    // Private windows can refuse it: the address of the next page carries the id.
  }
}

export function recallSignup(): Signup | null {
  let saved: Signup | null = null;
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {}
  const id = new URLSearchParams(location.search).get("r");
  if (!id || id === saved?.id) return saved;
  return { id, name: "" };
}
