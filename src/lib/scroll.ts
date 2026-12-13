export const APP_SCROLL_CONTAINER_ID = 'app-scroll-container';

/**
 * Scrolls the dedicated app scroll container (or window fallback) cleanly to the top.
 */
export function scrollAppToTop(): void {
  if (typeof document !== 'undefined') {
    const el = document.getElementById(APP_SCROLL_CONTAINER_ID);
    if (el) {
      el.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
  }
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}

/**
 * Prevents iOS Safari / iOS Brave WKWebView pull-to-refresh rubber-banding at the top edge
 * WITHOUT interfering with normal up/down scrolling, modal scrolling, taps, or canvas mini-games.
 */
export function installIosPullToRefreshGuard(): () => void {
  if (typeof document === 'undefined') return () => {};

  let startX = 0;
  let startY = 0;

  const isScrollableAncestorScrolled = (target: EventTarget | null): boolean => {
    let node = target instanceof HTMLElement ? target : null;
    while (node && node !== document.documentElement) {
      if (node.scrollTop > 0) {
        return true;
      }
      node = node.parentElement;
    }
    const appScroll = document.getElementById(APP_SCROLL_CONTAINER_ID);
    if (appScroll && appScroll.scrollTop > 0) {
      return true;
    }
    return window.scrollY > 0;
  };

  const onTouchStart = (e: TouchEvent) => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  };

  const onTouchMove = (e: TouchEvent) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    // Allow interactive controls like range sliders and mini-game canvases to handle touch freely
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'CANVAS')
    ) {
      return;
    }

    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;

    // Only cancel downward drag when ALREADY at the very top of every scroll container
    if (dy > 0 && Math.abs(dy) >= Math.abs(dx) && !isScrollableAncestorScrolled(e.target)) {
      if (e.cancelable) {
        e.preventDefault();
      }
    }
  };

  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchmove', onTouchMove, { passive: false });

  return () => {
    document.removeEventListener('touchstart', onTouchStart);
    document.removeEventListener('touchmove', onTouchMove);
  };
}
