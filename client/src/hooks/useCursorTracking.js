import { useState, useEffect, useRef } from 'react';

export function useCursorTracking() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateCursorPosition = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateCursorPosition);
    return () => window.removeEventListener('mousemove', updateCursorPosition);
  }, []);

  return cursorPosition;
}

export function useInteractiveButton() {
  const buttonRef = useRef(null);
  const [transform, setTransform] = useState('');
  const cursorPosition = useCursorTracking();

  useEffect(() => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    // Calculate distance from cursor to button center
    const deltaX = cursorPosition.x - buttonCenterX;
    const deltaY = cursorPosition.y - buttonCenterY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // Only apply effect if cursor is within 300px
    const maxDistance = 300;
    if (distance < maxDistance) {
      // Calculate movement (stronger when closer)
      const strength = 1 - distance / maxDistance;
      const moveX = (deltaX / distance) * strength * 15;
      const moveY = (deltaY / distance) * strength * 15;

      setTransform(`translate(${moveX}px, ${moveY}px) scale(${1 + strength * 0.05})`);
    } else {
      setTransform('');
    }
  }, [cursorPosition]);

  return { buttonRef, transform };
}

