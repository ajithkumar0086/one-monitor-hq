import { useEffect, useRef } from 'react';

interface FloatingElement3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
  delay?: number;
}

export const FloatingElement3D = ({ 
  children, 
  className = '', 
  intensity = 'medium',
  delay = 0 
}: FloatingElement3DProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) / rect.width;
      const deltaY = (e.clientY - centerY) / rect.height;
      
      const intensityMap = {
        low: 5,
        medium: 15,
        high: 25
      };
      
      const maxTilt = intensityMap[intensity];
      const tiltX = deltaY * maxTilt;
      const tiltY = deltaX * -maxTilt;
      
      element.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(20px)`;
    };

    const handleMouseLeave = () => {
      element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [intensity]);

  return (
    <div 
      ref={elementRef}
      className={`transform-gpu transition-transform duration-300 ease-out ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const GlowingOrb = ({ 
  size = 'md', 
  color = 'primary',
  className = '',
  animate = true 
}: {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'accent' | 'white';
  className?: string;
  animate?: boolean;
}) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12', 
    lg: 'w-16 h-16'
  };

  const colorMap = {
    primary: 'bg-gradient-primary shadow-glow',
    accent: 'bg-gradient-to-r from-accent to-primary shadow-glow-accent',
    white: 'bg-white/20 shadow-lg'
  };

  return (
    <div className={`
      ${sizeMap[size]} 
      ${colorMap[color]} 
      rounded-full 
      ${animate ? 'animate-float' : ''} 
      backdrop-blur-sm
      ${className}
    `}>
      <div className={`w-full h-full rounded-full bg-white/10 ${animate ? 'animate-glow' : ''}`} />
    </div>
  );
};

export const ParallaxContainer = ({ 
  children, 
  speed = 0.5,
  className = '' 
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrolled = window.pageYOffset;
      const rate = scrolled * speed;

      container.style.transform = `translateY(${rate}px)`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div ref={containerRef} className={`transform-gpu ${className}`}>
      {children}
    </div>
  );
};