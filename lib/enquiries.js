export const STATUSES = ["New", "Contacted", "Site Visit", "Reserved", "Closed"];

function notify() {
  window.dispatchEvent(new Event("cantt-enquiries"));
}

export async function loadEnquiries() {
  const response = await fetch("/api/enquiries");
  if (!response.ok) return [];
  return response.json();
}

export async function addEnquiry(entry) {
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });
  if (!response.ok) throw new Error("Could not save the enquiry.");
  const created = await response.json();
  notify();
  return created;
}

export async function updateEnquiry(id, patch) {
  const response = await fetch(`/api/enquiries/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!response.ok) throw new Error("Could not update the enquiry.");
  notify();
  return response.json();
}

export async function deleteEnquiry(id) {
  const response = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Could not delete the enquiry.");
  notify();
}

export function formatDate(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  if (!day) return value;
  return `${day}/${month}/${year}`;
}
