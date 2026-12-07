import { Modal } from './Modal';

type Props = { open: boolean; onCancel: () => void; onRestart: () => void };

export function RestartModal({ open, onCancel, onRestart }: Props) {
  return (
    // Esc means "No, cancel"; focus starts on Cancel, the safe choice.
    <Modal open={open} labelledBy="restart-title" onCancel={onCancel}>
      <h2 id="restart-title" className="modal__title">
        Restart game?
      </h2>
      <div className="modal__actions">
        <button type="button" className="button button--silver" onClick={onCancel}>
          No, cancel
        </button>
        <button type="button" className="button button--amber" onClick={onRestart}>
          Yes, restart
        </button>
      </div>
    </Modal>
  );
}
