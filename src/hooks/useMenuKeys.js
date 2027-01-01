import { useEffect } from 'react';

export function useMenuKeys({
  count = 0,
  activeIndex = 0,
  onChange,
  onConfirm,
  onBack,
  axis = 'vertical',
  disabled = false,
} = {}) {
  useEffect(() => {
    if (disabled) return undefined;

    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        if (e.key === 'Escape' && onBack) {
          e.preventDefault();
          onBack();
        }
        return;
      }

      const prevKeys = axis === 'horizontal' ? ['ArrowLeft', 'a', 'A'] : ['ArrowUp', 'w', 'W'];
      const nextKeys = axis === 'horizontal' ? ['ArrowRight', 'd', 'D'] : ['ArrowDown', 's', 'S'];

      if (count > 0 && onChange && prevKeys.includes(e.key)) {
        e.preventDefault();
        onChange((activeIndex - 1 + count) % count);
      } else if (count > 0 && onChange && nextKeys.includes(e.key)) {
        e.preventDefault();
        onChange((activeIndex + 1) % count);
      } else if (e.key === 'Enter' && onConfirm) {
        if (tag === 'A' || tag === 'BUTTON') return;
        e.preventDefault();
        onConfirm(activeIndex);
      } else if (e.key === 'Escape' && onBack) {
        e.preventDefault();
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [count, activeIndex, onChange, onConfirm, onBack, axis, disabled]);
}
