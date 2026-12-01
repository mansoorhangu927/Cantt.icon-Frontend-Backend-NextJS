import { Enquiry, ensureDatabase } from "@/models";

function serializeEnquiry(record) {
  if (!record) return null;
  const plain = record.get({ plain: true });
  return {
    id: String(plain.id),
    name: plain.name,
    phone: plain.phone,
    email: plain.email,
    interest: plain.interest,
    budget: plain.budget || "",
    date: plain.date || "",
    time: plain.time || "",
    status: plain.status || "New",
    message: plain.message || "",
    source: plain.source || "Website",
    createdAt: plain.createdAt ? new Date(plain.createdAt).toISOString() : undefined,
  };
}

export async function listEnquiries() {
  await ensureDatabase();
  const rows = await Enquiry.findAll({
    order: [["id", "DESC"]],
  });
  return rows.map(serializeEnquiry);
}

export async function createEnquiry(entry) {
  await ensureDatabase();
  const created = await Enquiry.create({
    name: String(entry.name || "").trim(),
    phone: String(entry.phone || "").trim(),
    email: String(entry.email || "").trim(),
    interest: String(entry.interest || "Commercial Shop").trim(),
    budget: String(entry.budget || "").trim(),
    date: String(entry.date || "").trim(),
    time: String(entry.time || "").trim(),
    status: String(entry.status || "New").trim(),
    message: String(entry.message || "").trim(),
    source: String(entry.source || "Website").trim(),
  });
  return serializeEnquiry(created);
}

const allowedPatchFields = ["name", "phone", "email", "interest", "budget", "date", "time", "status", "message", "source"];

export async function patchEnquiry(id, patch) {
  await ensureDatabase();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;

  const record = await Enquiry.findByPk(numericId);
  if (!record) return null;

  const updates = {};
  for (const field of allowedPatchFields) {
    if (Object.prototype.hasOwnProperty.call(patch, field) && patch[field] !== undefined) {
      updates[field] = String(patch[field] ?? "").trim();
    }
  }

  if (Object.keys(updates).length > 0) {
    await record.update(updates);
  }
  return serializeEnquiry(record);
}

export async function removeEnquiry(id) {
  await ensureDatabase();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return;
  await Enquiry.destroy({ where: { id: numericId } });
}
