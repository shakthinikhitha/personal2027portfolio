import { useRef, useState } from 'react';

/**
 * Lightweight, hardware-accelerated 3D perspective tilt wrapper with optional
 * cursor-following glossy sheen and dynamic border/elevation feedback.
 * Automatically disables pointer tilt on touch devices and when prefers-reduced-motion is active.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  sheen = false,
}) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    active: false,
    glareX: 50,
    glareY: 50,
  });

  const isMotionRestricted = () =>
    typeof window === 'undefined' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    window.matchMedia('(pointer: coarse)').matches;

  const handleMouseMove = (event) => {
    if (isMotionRestricted()) return;

    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const normX = (event.clientX - rect.left) / rect.width;
    const normY = (event.clientY - rect.top) / rect.height;

    const rotateX = Number((-(normY - 0.5) * maxTilt).toFixed(2));
    const rotateY = Number(((normX - 0.5) * maxTilt).toFixed(2));

    setTilt({
      rotateX,
      rotateY,
      scale: 1.015,
      active: true,
      glareX: Math.round(normX * 100),
      glareY: Math.round(normY * 100),
    });
  };

  const handleMouseLeave = () => {
    setTilt({
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      active: false,
      glareX: 50,
      glareY: 50,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${tilt.scale}, ${tilt.scale}, ${tilt.scale})`,
        transformStyle: 'preserve-3d',
      }}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}

      {sheen && (
        <div
          aria-hidden="true"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.24), rgba(37, 99, 235, 0.08) 40%, transparent 72%)`,
          }}
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20"
        />
      )}
    </div>
  );
}
