// Simple mock API so the app works without a backend
const store = {
  get(k, d) {
    const v = localStorage.getItem(k);
    if (!v) return d;
    try { return JSON.parse(v); } catch { return d; }
  },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};

function id() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function seedMoods() {
  const moods = store.get("mock_moods", []);
  if (moods.length) return moods;
  const days = 14;
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const mood = 4 + Math.round(Math.random() * 6);
    const stress = Math.max(0, 10 - mood) - Math.round(Math.random() * 2);
    moods.push({ _id: id(), timestamp: d.toISOString(), level: Math.max(0, Math.min(10, mood)), stress: Math.max(0, Math.min(10, stress)) });
  }
  store.set("mock_moods", moods);
  return moods;
}

function ensureUser() {
  let user = store.get("mock_user", null);
  if (!user) {
    user = { id: id(), name: "Demo User", email: "demo@example.com", role: "user" };
    store.set("mock_user", user);
  }
  let token = store.get("mock_token", "");
  if (!token) {
    token = "mock-token-" + id();
    store.set("mock_token", token);
  }
  return { user, token };
}

export async function mockRequest(method, path, body) {
  await new Promise((r) => setTimeout(r, 150)); // small delay

  // Auth
  if (method === "POST" && path === "auth/register") {
    const { name, email, role } = body || {};
    const user = { id: id(), name: name || "New User", email: email || "user@example.com", role: role || "user" };
    const token = "mock-token-" + id();
    store.set("mock_user", user);
    store.set("mock_token", token);
    return { token, user };
  }
  if (method === "POST" && path === "auth/login") {
    const { user, token } = ensureUser();
    return { token, user };
  }
  if (method === "GET" && path.startsWith("auth/callback")) {
    const { user, token } = ensureUser();
    return { token, user };
  }

  // Users
  if (method === "GET" && path === "users/patients") {
    return { data: [{ name: "Aisha", mood: 7, stress: 3 }, { name: "Liam", mood: 5, stress: 6 }, { name: "Noah", mood: 8, stress: 2 }] };
  }
  if (method === "GET" && path === "users/wards") {
    return { data: [{ name: "Alex", lastCheckIn: "Today 2:14 PM", status: "stable" }, { name: "Maya", lastCheckIn: "Yesterday 7:40 PM", status: "improving" }] };
  }

  // Moods
  if (method === "GET" && path === "moods/recent") {
    const moods = seedMoods();
    return { data: moods.map((m) => ({ date: m.timestamp.slice(0, 10), mood: m.level, stress: m.stress })) };
  }
  if (method === "POST" && path === "moods") {
    const moods = store.get("mock_moods", []);
    const doc = { _id: id(), timestamp: new Date().toISOString(), level: body?.level ?? 5, stress: body?.stress ?? 5 };
    moods.push(doc);
    store.set("mock_moods", moods);
    return { data: doc };
  }

  // Journals
  if (method === "GET" && path === "journals") {
    const arr = store.get("mock_journals", []);
    return { data: arr.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 50) };
  }
  if (method === "POST" && path === "journals") {
    const arr = store.get("mock_journals", []);
    const doc = { _id: id(), title: body?.title || "Untitled", content: body?.content || "", createdAt: new Date().toISOString() };
    arr.push(doc);
    store.set("mock_journals", arr);
    return { data: { _id: doc._id } };
  }

  // Analytics
  if (method === "GET" && path === "analytics/summary") {
    const moods = seedMoods();
    const count = moods.length;
    const avgMood = count ? moods.reduce((a, b) => a + b.level, 0) / count : 0;
    const avgStress = count ? moods.reduce((a, b) => a + b.stress, 0) / count : 0;
    return { data: { count, avgMood, avgStress } };
  }

  return { ok: true };
}