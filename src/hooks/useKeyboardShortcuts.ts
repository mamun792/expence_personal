import { useEffect } from 'react';

interface KeyboardShortcutOptions {
  onAddTransaction?: () => void;
  onCloseModal?: () => void;
  onEscape?: () => void;
}

export function useKeyboardShortcuts(options: KeyboardShortcutOptions) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + N: Add new transaction
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        options.onAddTransaction?.();
      }

      // Esc: Close modal
      if (e.key === 'Escape') {
        options.onEscape?.();
        options.onCloseModal?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [options]);
}
