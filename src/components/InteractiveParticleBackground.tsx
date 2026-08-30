import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  alpha: number;
  baseAlpha: number;
}

export default function InteractiveParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; isHovering: boolean }>({
    x: -1000,
    y: -1000,
    isHovering: false,
  });
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const isDark = theme === 'dark';

    const resize = () => {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      initParticles(rect.width, rect.height);
    };

    const initParticles = (width: number, height: number) => {
      particles = [];
      // Dynamic count based on area (density optimized)
      const count = Math.min(Math.floor((width * height) / 14000), 55);

      const colorPalette = isDark
        ? [
            { color: '99, 102, 241', alpha: 0.35 }, // Indigo
            { color: '139, 92, 246', alpha: 0.35 }, // Violet
            { color: '16, 185, 129', alpha: 0.3 },  // Emerald
            { color: '14, 165, 233', alpha: 0.35 }, // Sky cyan
            { color: '245, 158, 11', alpha: 0.25 }, // Amber
          ]
        : [
            { color: '79, 70, 229', alpha: 0.25 },  // Deep Indigo
            { color: '124, 58, 237', alpha: 0.22 }, // Violet
            { color: '5, 150, 105', alpha: 0.22 },  // Emerald
            { color: '2, 132, 199', alpha: 0.25 },  // Cyan
            { color: '217, 119, 6', alpha: 0.2 },   // Amber
          ];

      for (let i = 0; i < count; i++) {
        const selected = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        const baseRadius = Math.random() * 1.8 + 1.2;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: baseRadius,
          baseRadius: baseRadius,
          color: selected.color,
          alpha: selected.alpha * (Math.random() * 0.5 + 0.75),
          baseAlpha: selected.alpha,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        isHovering: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = {
        x: -1000,
        y: -1000,
        isHovering: false,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!container || !e.touches[0]) return;
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
        isHovering: true,
      };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove);

    resize();

    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const maxConnectDistance = 110;
      const mouseInteractionRadius = 140;

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move
        p.x += p.vx * 60 * dt;
        p.y += p.vy * 60 * dt;

        // Bounce from boundaries gently
        if (p.x < 0) {
          p.x = 0;
          p.vx *= -1;
        } else if (p.x > width) {
          p.x = width;
          p.vx *= -1;
        }

        if (p.y < 0) {
          p.y = 0;
          p.vy *= -1;
        } else if (p.y > height) {
          p.y = height;
          p.vy *= -1;
        }

        // Mouse gravity / subtle repulsion
        if (mouse.isHovering) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseInteractionRadius && dist > 0) {
            const force = (1 - dist / mouseInteractionRadius) * 20;
            // Gentle fluid attraction with light orbital displacement
            p.x += (dx / dist) * force * dt;
            p.y += (dy / dist) * force * dt;
            p.radius = p.baseRadius + (1 - dist / mouseInteractionRadius) * 2;
            p.alpha = Math.min(p.baseAlpha * 2, 0.85);
          } else {
            p.radius += (p.baseRadius - p.radius) * 0.05;
            p.alpha += (p.baseAlpha - p.alpha) * 0.05;
          }
        } else {
          p.radius += (p.baseRadius - p.radius) * 0.05;
          p.alpha += (p.baseAlpha - p.alpha) * 0.05;
        }

        // Render particle with subtle bloom glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(p.radius, 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        // Connect particles within proximity
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);

          if (cdist < maxConnectDistance) {
            const lineAlpha = (1 - cdist / maxConnectDistance) * (isDark ? 0.12 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${p.color}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to mouse pointer
        if (mouse.isHovering) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mdist < mouseInteractionRadius) {
            const mLineAlpha = (1 - mdist / mouseInteractionRadius) * (isDark ? 0.22 : 0.15);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${p.color}, ${mLineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      id="interactive-particle-canvas-container"
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
}
