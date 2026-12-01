"use client";

import { useEffect } from "react";

export default function ConfirmDeleteModal({ open, itemName, deleting = false, onCancel, onConfirm }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape" && !deleting) onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, deleting, onCancel]);

  if (!open) return null;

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
        <h3 id="deleteModalTitle">Delete Enquiry?</h3>
        <p>
          Are you sure you want to permanently delete
          {itemName ? <> the enquiry from <strong>{itemName}</strong></> : " this enquiry"}?
          This action cannot be undone.
        </p>
        <div className="admin-modal-actions">
          <button type="button" className="admin-back" disabled={deleting} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="admin-modal-danger" disabled={deleting} onClick={onConfirm}>
            {deleting ? "Deleting..." : "Delete Enquiry"}
          </button>
        </div>
      </div>
    </div>
  );
}
