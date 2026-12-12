import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, [role="button"], .hover-target';

/**
 * Custom cursor with dot + ring that follows mouse movement.
 * Uses event delegation so dynamically rendered buttons/tabs also trigger hover state.
 */
const CustomCursor = () => {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dot.current || !ring.current) return;
    gsap.to(dot.current, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' });
    gsap.to(ring.current, { x: e.clientX, y: e.clientY, duration: 0.65, ease: 'power3.out' });
  }, []);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) {
        gsap.to(ring.current, { scale: 1.5, borderColor: '#22D3EE', duration: 0.25 });
        gsap.to(dot.current, { scale: 0, duration: 0.25 });
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const related = e.relatedTarget as Element | null;
      if (target?.closest(INTERACTIVE_SELECTOR) && !related?.closest(INTERACTIVE_SELECTOR)) {
        gsap.to(ring.current, { scale: 1, borderColor: 'rgba(255,255,255,0.3)', duration: 0.25 });
        gsap.to(dot.current, { scale: 1, duration: 0.25 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('pointerover', handlePointerOver);
    document.addEventListener('pointerout', handlePointerOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
    };
  }, [handleMouseMove]);

  return (
    <div
      className="hidden md:block fixed inset-0 pointer-events-none z-[100] mix-blend-difference overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={dot}
        className="w-2 h-2 bg-white rounded-full absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={ring}
        className="w-11 h-11 border border-white/30 rounded-full absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
};

export default CustomCursor;
