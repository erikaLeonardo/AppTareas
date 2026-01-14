import React from "react";
import ReactDOM from "react-dom";
import "./Modal.css";

function Modal({ children, onClose }) {
    return ReactDOM.createPortal(
        <div className="modal" role="dialog" aria-modal="true">
            <div className="modal__backdrop" onClick={onClose} />
            <div className="modal__card" role="document">
                <button
                type="button"
                className="modal__close"
                onClick={onClose}
                aria-label="Cerrar"
                >
                ×
                </button>

                {children}
            </div>
        </div>,
        document.getElementById("modal")
    );
}

export { Modal };
