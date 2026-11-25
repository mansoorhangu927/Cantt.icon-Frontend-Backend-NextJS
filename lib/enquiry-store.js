import { promises as fs } from "fs";
import path from "path";

const file = path.join(process.cwd(), "data", "enquiries.json");

const seed = [
  { id: "1", name: "Maryam Shah", phone: "0000 0000000", email: "domain@gmail.com", interest: "Corporate Office", budget: "PKR 10 - 25M", date: "2026-11-20", time: "3:00 - 4:00 PM", status: "New", message: "Needs parking details for staff.", source: "Website" },
  { id: "2", name: "Imran Khattak", phone: "0000 0000000", email: "imran@domain.com", interest: "Commercial Shop", budget: "PKR 20 - 25M", date: "2026-11-21", time: "4:00 - 5:00 PM", status: "Contacted", message: "", source: "Website" },
  { id: "3", name: "Bilal Afridi", phone: "0000 0000000", email: "bilal@domain.com", interest: "Commercial Shop", budget: "PKR 20 - 25M", date: "2026-11-21", time: "4:00 - 5:00 PM", status: "Site Visit", message: "", source: "Website" },
  { id: "4", name: "Faisal Khan", phone: "0000 0000000", email: "faisal@domain.com", interest: "Commercial Shop", budget: "PKR 20 - 25M", date: "2026-11-21", time: "4:00 - 5:00 PM", status: "Reserved", message: "", source: "Website" },
  { id: "5", name: "Ayesha Gul", phone: "0000 0000000", email: "ayesha@domain.com", interest: "Commercial Shop", budget: "PKR 20 - 25M", date: "2026-11-21", time: "4:00 - 5:00 PM", status: "Closed", message: "", source: "Website" },
];

async function readList() {
  try {
    const raw = await fs.readFile(file, "utf8");
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : seed;
  } catch {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(seed, null, 2));
    return seed;
  }
}

async function writeList(list) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(list, null, 2));
}

export async function listEnquiries() {
  return readList();
}

export async function createEnquiry(entry) {
  const list = await readList();
  const created = {
    id: String(Date.now()),
    status: "New",
    source: "Website",
    message: "",
    budget: "",
    ...entry,
  };
  await writeList([created, ...list]);
  return created;
}

export async function patchEnquiry(id, patch) {
  const list = await readList();
  const next = list.map((item) => (item.id === id ? { ...item, ...patch, id: item.id } : item));
  await writeList(next);
  return next.find((item) => item.id === id) || null;
}

export async function removeEnquiry(id) {
  const list = await readList();
  await writeList(list.filter((item) => item.id !== id));
}
