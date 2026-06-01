import React, { useState, useEffect, useRef } from 'react';

const StatCounter = ({ endValue, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef(null);

  // Intersection Observer to start animation when on-screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasStarted]);

  // requestAnimationFrame logic for ultra-smooth easing
  useEffect(() => {
    if (!hasStarted) return;

    let startTime = null;
    const cleanNumber = parseInt(String(endValue).replace(/[^0-9]/g, ''), 10);
    
    if (isNaN(cleanNumber)) {
      setCount(endValue);
      return;
    }

    const stepAnimation = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic formula
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easeProgress * cleanNumber);

      setCount(currentValue);

      if (elapsed < duration) {
        requestAnimationFrame(stepAnimation);
      } else {
        setCount(cleanNumber);
      }
    };

    requestAnimationFrame(stepAnimation);
  }, [hasStarted, endValue, duration]);

  const displayString = () => {
    const isNum = !isNaN(parseInt(String(endValue).replace(/[^0-9]/g, ''), 10));
    if (!isNum) return endValue;
    return count.toLocaleString() + suffix;
  };

  return (
    <span ref={containerRef} style={{ display: 'inline-block', fontVariantNumeric: 'tabular-nums' }}>
      {displayString()}
    </span>
  );
};

export default StatCounter;
