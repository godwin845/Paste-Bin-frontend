
const API = process.env.NEXT_PUBLIC_API_URL;

export async function createPaste(data: {
  content: string;
  expireMinutes?: number;
  maxViews?: number;
}) {
  const res = await fetch(`${API}/api/pastes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) throw new Error("Failed to create paste");
  return res.json();
}

export async function getPaste(id: string) {
  const res = await fetch(`${API}/api/pastes/${id}`, {
    cache: "no-store"
  });

  if (res.status === 410) throw new Error("expired");
  if (!res.ok) throw new Error("notfound");

  return res.json();
}