'use client';

import { useState, useEffect } from 'react';

export default function AnimatedGhost({ ghost, isMoving }) {
  const [animationClass, setAnimationClass] = useState('ghost-float');
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (isMoving) {
      setIsTransitioning(true);
      setAnimationClass('ghost-move');
      
      // Smooth transition effect
      const timer1 = setTimeout(() => {
        setAnimationClass('ghost-float');
      }, 800);
      
      const timer2 = setTimeout(() => {
        setIsTransitioning(false);
      }, 1000);
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    } else {
      setAnimationClass('ghost-float');
      setIsTransitioning(false);
    }
  }, [isMoving]);

  return (
    <div className={`
      w-full h-full flex items-center justify-center text-2xl 
      transition-all duration-700 ease-in-out 
      ${animationClass}
      ${isTransitioning ? 'scale-110 opacity-80' : 'scale-100 opacity-100'}
      transform
    `}>
      👻
    </div>
  );
}
