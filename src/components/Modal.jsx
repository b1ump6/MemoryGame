import { createPortal } from "react-dom";

const modalRoot = document.getElementById('modal');

function Modal({handleCloseModal}) {
    return createPortal(
        <div className="modal">
            <div className="modal-content">
                <div className="close-modal" onClick={handleCloseModal}>&times;</div>
                <div className="modal-text">Вы выиграли! 🥳</div>
            </div>
        </div>,
        modalRoot
    )
}

export default Modal;