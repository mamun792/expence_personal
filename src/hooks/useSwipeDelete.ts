import { useEffect, useRef } from 'react';

interface SwipeOptions {
  onSwipe: () => void;
  threshold?: number;
}

export function useSwipeDelete(ref: React.RefObject<HTMLElement>, { onSwipe, threshold = 50 }: SwipeOptions) {
  const touchStartX = useRef(0);

  useEffect(() => {
    if (!ref.current) return;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX.current - touchEndX;

      // Swiped left more than threshold
      if (diff > threshold) {
        onSwipe();
      }
    };

    ref.current.addEventListener('touchstart', handleTouchStart);
    ref.current.addEventListener('touchend', handleTouchEnd);

    return () => {
      if (ref.current) {
        ref.current.removeEventListener('touchstart', handleTouchStart);
        ref.current.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, [ref, onSwipe, threshold]);
}
