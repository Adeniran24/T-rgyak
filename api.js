const API_BASE = "http://192.168.50.49:3005";

export async function getItems() {
  const r = await fetch(`${API_BASE}/items`);
  if (!r.ok) throw new Error("Nem sikerült lekérni az item listát");
  return r.json();
}

export async function getItemById(id) {
  const r = await fetch(`${API_BASE}/items/${id}`);
  if (!r.ok) throw new Error("Nem sikerült lekérni az itemet");
  return r.json();
}
