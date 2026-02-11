import { useEffect, useRef } from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

interface GenerativeCanvasProps {
  scrollProgress: MotionValue<number>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  color: string;
  size: number;
  alpha: number;
}

export default function GenerativeCanvas({ scrollProgress }: GenerativeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const animationFrame = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    // Color palette
    const colors = [
      '#a855f7', // purple-500
      '#ec4899', // pink-500
      '#3b82f6', // blue-500
      '#8b5cf6', // violet-500
      '#06b6d4', // cyan-500
    ];

    // Initialize particles
    const initParticles = () => {
      particles.current = [];
      const particleCount = Math.floor((canvas.width / window.devicePixelRatio) / 3);
      
      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        const radius = Math.min(canvas.width, canvas.height) / window.devicePixelRatio / 3;
        
        particles.current.push({
          x: Math.random() * (canvas.width / window.devicePixelRatio),
          y: Math.random() * (canvas.height / window.devicePixelRatio),
          vx: 0,
          vy: 0,
          targetX: (canvas.width / window.devicePixelRatio) / 2 + Math.cos(angle) * radius,
          targetY: (canvas.height / window.devicePixelRatio) / 2 + Math.sin(angle) * radius,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 3 + 1,
          alpha: Math.random() * 0.6 + 0.4,
        });
      }
    };

    initParticles();

    // Animation loop
    let time = 0;
    const animate = () => {
      time += 0.016;
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const progress = scrollProgress.get();
      const morphProgress = Math.min(progress * 2, 1);

      particles.current.forEach((particle, index) => {
        // Update target position based on scroll
        const angle = (index / particles.current.length) * Math.PI * 2 + time;
        const baseRadius = Math.min(rect.width, rect.height) / 3;
        const radius = baseRadius * (1 - morphProgress * 0.5);
        
        particle.targetX = rect.width / 2 + Math.cos(angle) * radius;
        particle.targetY = rect.height / 2 + Math.sin(angle) * radius + Math.sin(time + index * 0.1) * 20;

        // Spring physics
        const dx = particle.targetX - particle.x;
        const dy = particle.targetY - particle.y;
        particle.vx += dx * 0.02;
        particle.vy += dy * 0.02;
        particle.vx *= 0.92;
        particle.vy *= 0.92;
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Draw particle
        ctx.globalAlpha = particle.alpha * (1 - progress * 0.5);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // Draw connections
        particles.current.forEach((otherParticle, otherIndex) => {
          if (otherIndex <= index) return;
          
          const dist = Math.hypot(particle.x - otherParticle.x, particle.y - otherParticle.y);
          const maxDist = 100;
          
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.3 * (1 - progress * 0.7);
            ctx.globalAlpha = lineAlpha;
            ctx.strokeStyle = particle.color;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
          }
        });
      });

      // Draw evolving shapes based on scroll
      if (morphProgress > 0.3) {
        ctx.globalAlpha = (morphProgress - 0.3) * 0.5;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const shapeRadius = Math.min(rect.width, rect.height) / 4;

        // Draw morphing circle/polygon
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        const sides = Math.floor(3 + morphProgress * 5);
        for (let i = 0; i <= sides; i++) {
          const angle = (i / sides) * Math.PI * 2 - Math.PI / 2 + time * 0.5;
          const r = shapeRadius * (1 + Math.sin(time * 2 + i) * 0.1);
          const x = centerX + Math.cos(angle) * r;
          const y = centerY + Math.sin(angle) * r;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.closePath();
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      animationFrame.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
      window.removeEventListener('resize', resize);
    };
  }, [scrollProgress]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: 0.5 }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ maxWidth: '800px', maxHeight: '600px' }}
      />
    </motion.div>
  );
}
