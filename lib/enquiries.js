export const STATUSES = ["New", "Contacted", "Site Visit", "Reserved", "Closed"];

const KEY = "cantt-enquiries";

const seed = [
  { id: "1", name: "Maryam Shah", phone: "0000 0000000", email: "domain@gmail.com", interest: "Corporate Office", budget: "PKR 10 - 25M", date: "2026-11-20", time: "3:00 - 4:00 PM", status: "New", message: "Needs parking details for staff.", source: "Website" },
  { id: "2", name: "Imran Khattak", phone: "0000 0000000", email: "imran@domain.com", interest: "Commercial Shop", budget: "PKR 20 - 25M", date: "2026-11-21", time: "4:00 - 5:00 PM", status: "Contacted", message: "", source: "Website" },
  { id: "3", name: "Bilal Afridi", phone: "0000 0000000", email: "bilal@domain.com", interest: "Commercial Shop", budget: "PKR 20 - 25M", date: "2026-11-21", time: "4:00 - 5:00 PM", status: "Site Visit", message: "", source: "Website" },
  { id: "4", name: "Faisal Khan", phone: "0000 0000000", email: "faisal@domain.com", interest: "Commercial Shop", budget: "PKR 20 - 25M", date: "2026-11-21", time: "4:00 - 5:00 PM", status: "Reserved", message: "", source: "Website" },
  { id: "5", name: "Ayesha Gul", phone: "0000 0000000", email: "ayesha@domain.com", interest: "Commercial Shop", budget: "PKR 20 - 25M", date: "2026-11-21", time: "4:00 - 5:00 PM", status: "Closed", message: "", source: "Website" },
];

export function loadEnquiries() {
  if (typeof window === "undefined") return seed;
  const raw = window.localStorage.getItem(KEY);
  if (!raw) {
    window.localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return seed;
  }
}

export function saveEnquiries(list) {
  window.localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("cantt-enquiries"));
}

export function addEnquiry(entry) {
  const list = loadEnquiries();
  const next = [{ id: String(Date.now()), status: "New", source: "Website", message: "", budget: "", ...entry }, ...list];
  saveEnquiries(next);
  return next[0];
}

export function updateEnquiry(id, patch) {
  const next = loadEnquiries().map((item) => (item.id === id ? { ...item, ...patch } : item));
  saveEnquiries(next);
}

export function deleteEnquiry(id) {
  saveEnquiries(loadEnquiries().filter((item) => item.id !== id));
}

export function formatDate(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  if (!day) return value;
  return `${day}/${month}/${year}`;
}
