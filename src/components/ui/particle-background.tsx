'use client';

import { useRef, useEffect, useCallback } from 'react';

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -9999, y: -9999 });

  const animationFrameId = useRef<number>();

  const draw = useCallback((ctx: CanvasRenderingContext2D, frameCount: number) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const time = frameCount * 0.002;
    const numLines = 30;
    
    const primaryColorHsl = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();

    for (let i = 0; i < numLines; i++) {
        const x_start = (Math.sin(time + i * 0.1) * 0.5 + 0.5) * ctx.canvas.width;
        const y_start = (Math.cos(time + i * 0.15) * 0.5 + 0.5) * ctx.canvas.height;
        const length = ctx.canvas.width * 0.15;
        const angle = Math.sin(time + i * 0.2) * Math.PI * 2;
        const x_end = x_start + Math.cos(angle) * length;
        const y_end = y_start + Math.sin(angle) * length;
        
        const distToMouse = Math.hypot(x_start - mousePos.current.x, y_start - mousePos.current.y);
        const intensity = Math.max(0, 1 - distToMouse / 300);

        // Main line
        ctx.beginPath();
        ctx.moveTo(x_start, y_start);
        ctx.lineTo(x_end, y_end);
        ctx.strokeStyle = `hsla(${primaryColorHsl}, ${0.1 + intensity * 0.3})`;
        ctx.lineWidth = 1 + intensity * 2;
        ctx.stroke();

        // Sparks
        if (intensity > 0.2) {
            for (let j = 0; j < Math.floor(intensity * 5); j++) {
                const spark_x = x_start + (Math.random() - 0.5) * 50 * intensity;
                const spark_y = y_start + (Math.random() - 0.5) * 50 * intensity;
                ctx.beginPath();
                ctx.arc(spark_x, spark_y, Math.random() * (1 + intensity), 0, Math.PI * 2);
                ctx.fillStyle = `hsla(60, 100%, 50%, ${Math.random() * 0.5 + intensity * 0.5})`;
                ctx.fill();
            }
        }

        // Mouse interaction glow
        if (distToMouse < 150) {
            const grad = ctx.createRadialGradient(mousePos.current.x, mousePos.current.y, 0, mousePos.current.x, mousePos.current.y, 150);
            grad.addColorStop(0, `hsla(${primaryColorHsl}, ${0.15 * (1 - distToMouse/150)})`);
            grad.addColorStop(1, 'transparent');
            ctx.fillStyle = grad;
            ctx.fillRect(0,0, ctx.canvas.width, ctx.canvas.height);
        }
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;
    
    let frameCount = 0;
    
    const setCanvasSize = () => {
        const { devicePixelRatio: ratio = 1 } = window;
        canvas.width = window.innerWidth * ratio;
        canvas.height = window.innerHeight * ratio;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        context.scale(ratio, ratio);
    };
    
    setCanvasSize();

    const handleMouseMove = (event: MouseEvent) => {
        mousePos.current = { x: event.clientX, y: event.clientY };
    };

    const render = () => {
      frameCount++;
      draw(context, frameCount);
      animationFrameId.current = window.requestAnimationFrame(render);
    };
    
    render();

    window.addEventListener('resize', setCanvasSize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId.current) {
        window.cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [draw]);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
}

export default ParticleBackground;