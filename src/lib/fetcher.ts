export async function apiFetch(input: RequestInfo, init?: RequestInit) {
  let res = await fetch(input, { ...init, credentials: "include" });

  if (res.status === 401) {
    const r = await fetch("/auth/refresh", {
      method: "POST",
      credentials: "include",
    });
    if (r.ok) {
      res = await fetch(input, { ...init, credentials: "include" });
    }
  }
  return res;
}
