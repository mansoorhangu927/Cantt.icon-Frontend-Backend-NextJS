"use client";

import { useEffect } from "react";

export default function ConfirmDeleteModal({
  open,
  itemName,
  count = 0,
  deleting = false,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape" && !deleting) onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, deleting, onCancel]);

  if (!open) return null;

  const isBulk = count > 1;
  const heading = isBulk ? `Delete ${count} Enquiries?` : "Delete Enquiry?";
  const confirmText = isBulk ? `Delete ${count} Enquiries` : "Delete Enquiry";

  return (
    <div
      className="admin-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deleteModalTitle"
      onClick={() => { if (!deleting) onCancel(); }}
    >
      <div className="admin-modal" onClick={(event) => event.stopPropagation()}>
        <div className="admin-modal-icon" aria-hidden="true">
          <img src="/assets/admin-delete.svg" alt="" width="20" height="22" />
        </div>
        <h3 id="deleteModalTitle">{heading}</h3>
        <p>
          Are you sure you want to permanently delete
          {isBulk ? (
            <> <strong>{count} selected enquiries</strong></>
          ) : itemName ? (
            <> the enquiry from <strong>{itemName}</strong></>
          ) : (
            " this enquiry"
          )}?
          This action cannot be undone.
        </p>
        <div className="admin-modal-actions">
          <button type="button" className="admin-back" disabled={deleting} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="admin-modal-danger" disabled={deleting} onClick={onConfirm}>
            {deleting ? "Deleting..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
