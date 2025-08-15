import React from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  cityName: string;
};

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  cityName,
}) => {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>Delete "{cityName}"?</h3>
        <p>Are you sure you want to remove this city from your saved list?</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <button className="modal-btn" onClick={onConfirm}>
            Delete
          </button>
          <button className="modal-btn cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
