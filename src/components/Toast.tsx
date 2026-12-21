interface ToastProps {
  message: string | null;
}

/**
 * Accessible live-region toast notification for copy actions.
 */
export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      {message}
    </div>
  );
}
