import { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';

const NEON_COLORS = [
  '#FF10F0', // Neon Pink
  '#39FF14', // Neon Green
  '#0FF0FC', // Neon Cyan
  '#FCE300', // Neon Yellow
  '#FF4F00', // Neon Orange
  '#B026FF', // Neon Purple
];

interface WheelProps {
  items: string[];
  onWinner: (winner: string) => void;
}

export function Wheel({ items, onWinner }: WheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const requestRef = useRef<number>(0);
  
  // Draw the wheel whenever items change or it rotates
  const drawWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10; // 10px padding

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (items.length === 0) {
      // Draw empty wheel
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.fillStyle = '#333';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#555';
      ctx.stroke();
      
      ctx.fillStyle = '#fff';
      ctx.font = '24px Bangers';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('No Names', centerX, centerY);
      return;
    }

    const arc = (2 * Math.PI) / items.length;

    for (let i = 0; i < items.length; i++) {
      const angle = rotationRef.current + i * arc;
      
      // Draw slice
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, angle, angle + arc, false);
      ctx.lineTo(centerX, centerY);
      
      ctx.fillStyle = NEON_COLORS[i % NEON_COLORS.length];
      ctx.fill();
      
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#000';
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle + arc / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#000';
      ctx.font = '24px Bangers';
      // Shadow for better readability
      ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
      ctx.shadowBlur = 4;
      ctx.fillText(items[i], radius - 20, 5);
      ctx.restore();
    }

    // Draw center peg
    ctx.beginPath();
    ctx.arc(centerX, centerY, 15, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#000';
    ctx.stroke();
  };

  const animate = () => {
    if (velocityRef.current > 0) {
      rotationRef.current += velocityRef.current;
      velocityRef.current *= 0.99; // Deceleration friction

      // Stop condition
      if (velocityRef.current < 0.002) {
        velocityRef.current = 0;
        setIsSpinning(false);
        
        // Calculate winner
        if (items.length > 0) {
          const arc = (2 * Math.PI) / items.length;
          // The pointer is at the right (0 radians by default, but let's say top which is -PI/2)
          // Actually, our pointer will be drawn separately, let's put it on the right edge (angle 0)
          // To calculate winner, we need the segment that intersects angle 0.
          
          // Normalize rotation to 0 - 2PI
          const normalizedRotation = rotationRef.current % (2 * Math.PI);
          // Angle of pointer is 0 (right side). 
          // The slice i goes from normalizedRotation + i*arc to normalizedRotation + (i+1)*arc
          // We want the slice where:
          // 0 = normalizedRotation + i*arc + 2*PI*k 
          // i*arc = -normalizedRotation
          let winningAngle = (2 * Math.PI - normalizedRotation) % (2 * Math.PI);
          const winnerIndex = Math.floor(winningAngle / arc);
          const winner = items[winnerIndex % items.length];
          
          onWinner(winner);
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      } else {
        requestRef.current = requestAnimationFrame(animate);
      }
    }
    drawWheel();
  };

  useEffect(() => {
    document.fonts.ready.then(() => {
      drawWheel();
    });
    drawWheel();
  }, [items]);

  useEffect(() => {
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  const spin = () => {
    if (isSpinning || items.length === 0) return;
    setIsSpinning(true);
    // Random initial velocity between 0.2 and 0.4
    velocityRef.current = 0.2 + Math.random() * 0.2;
    requestRef.current = requestAnimationFrame(animate);
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={500}
          height={500}
          className="max-w-full h-auto drop-shadow-[0_0_20px_rgba(255,16,240,0.5)]"
        />
        {/* Pointer Triangle (Right Side) */}
        <div className="absolute top-1/2 -right-4 -translate-y-1/2 w-0 h-0 border-t-[15px] border-t-transparent border-b-[15px] border-b-transparent border-r-[30px] border-r-white drop-shadow-md z-10" />
      </div>
      <button
        onClick={spin}
        disabled={isSpinning || items.length === 0}
        className="mt-8 px-12 py-4 text-3xl font-display uppercase tracking-widest text-[#050010] bg-yellow-400 rounded-full hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-[0_0_20px_rgba(252,227,0,0.7)]"
      >
        {isSpinning ? 'Spinning...' : 'Spin!'}
      </button>
    </div>
  );
}
