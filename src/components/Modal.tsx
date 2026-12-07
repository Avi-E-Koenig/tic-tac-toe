import { type ReactNode, useEffect, useRef } from 'react';

type Props = {
  open: boolean;
  labelledBy: string;
  /** Called on Esc; leave out to make the dialog require a button choice. */
  onCancel?: () => void;
  children: ReactNode;
};

/** Native <dialog> opened with showModal(): focus trap, inert page and Esc come from the browser. */
export function Modal({ open, labelledBy, onCancel, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // showModal() focuses the first button; move focus to the one marked as the main action.
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault(); // React state decides when the dialog closes
        onCancel?.();
      }}
    >
      {children}
    </dialog>
  );
}
