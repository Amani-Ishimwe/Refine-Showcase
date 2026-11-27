import React, { useEffect, useRef } from 'react';

interface LogoCanvasProps {
  className?: string;
  label?: string;
}

/** Draws the brand mark to canvas and gives it a light pointer-following tilt. */
const LogoCanvas: React.FC<LogoCanvasProps> = ({
  className = '',
  label = 'Amani Samuel logo',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const drawRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const size = 128;
    canvas.width = size;
    canvas.height = size;

    const image = new Image();
    imageRef.current = image;
    image.src = '/logo.png';
    drawRef.current = () => {
      if (!image.complete || !image.naturalWidth) return;
      const { x, y, active } = pointerRef.current;
      context.clearRect(0, 0, size, size);
      context.save();
      context.translate(size / 2 + (active ? x * 2 : 0), size / 2 + (active ? y * 2 : 0));
      context.rotate(active ? x * 0.12 : 0);
      context.scale(active ? 1.06 : 1, active ? 1.06 : 1);
      context.drawImage(image, -size / 2, -size / 2, size, size);
      context.restore();
    };
    image.onload = () => drawRef.current();
    if (image.complete) drawRef.current();

    return () => {
      image.onload = null;
      imageRef.current = null;
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current.active = true;
    drawRef.current();
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    drawRef.current();
  };

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      className={className}
      onPointerEnter={() => { pointerRef.current.active = true; drawRef.current(); }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    />
  );
};

export default LogoCanvas;
