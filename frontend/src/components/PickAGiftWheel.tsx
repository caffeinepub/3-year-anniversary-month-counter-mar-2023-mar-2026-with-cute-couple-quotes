import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gift, Heart } from 'lucide-react';
import { getSpinsRemaining, decrementSpin } from '@/lib/pickAGiftSession';
import { assetUrl } from '@/lib/assetUrl';

const segments = ['hugs', 'kisses', 'vids', 'pics', 'better luck next time 😘'];
const segmentColors = [
  'oklch(0.75 0.15 15)', // warm coral
  'oklch(0.70 0.18 25)', // peachy
  'oklch(0.80 0.12 35)', // soft yellow
  'oklch(0.72 0.16 20)', // rose
  'oklch(0.68 0.14 10)', // blush
];

export function PickAGiftWheel() {
  const [spinsRemaining, setSpinsRemaining] = useState(2);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    setSpinsRemaining(getSpinsRemaining());
    // Attempt to preload the audio, but handle gracefully if it fails
    try {
      audioRef.current = new Audio(assetUrl('assets/sfx/wheel-spin.mp3'));
      audioRef.current.volume = 0.3;
      audioRef.current.addEventListener('error', () => {
        setAudioError(true);
      });
    } catch (error) {
      setAudioError(true);
    }
  }, []);

  const handleSpin = () => {
    if (spinsRemaining <= 0 || isSpinning) return;

    setIsSpinning(true);
    setResult(null);

    // Play spin sound if available
    if (audioRef.current && !audioError) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Fail gracefully if audio playback is blocked
        setAudioError(true);
      });
    }

    // Random segment selection
    const selectedIndex = Math.floor(Math.random() * segments.length);
    const segmentAngle = 360 / segments.length;
    
    // Calculate rotation: multiple full spins + landing on selected segment
    // We rotate to the center of the segment (offset by half segment angle)
    const baseRotation = rotation;
    const spins = 5; // Number of full rotations
    const targetRotation = baseRotation + (spins * 360) + (360 - (selectedIndex * segmentAngle + segmentAngle / 2));
    
    setRotation(targetRotation);

    // After animation completes
    setTimeout(() => {
      setIsSpinning(false);
      setResult(segments[selectedIndex]);
      const newSpinsRemaining = decrementSpin();
      setSpinsRemaining(newSpinsRemaining);
    }, 4000);
  };

  return (
    <section className="container mx-auto px-4 py-20 md:py-24">
      <Card className="max-w-3xl mx-auto shadow-romantic border-primary/30">
        <CardHeader>
          <CardTitle className="text-4xl md:text-5xl font-serif text-center text-primary flex items-center justify-center gap-3">
            <Gift className="w-9 h-9" />
            Pick a Gift
            <Gift className="w-9 h-9" />
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 md:p-12">
          {/* Wheel Container */}
          <div className="relative w-full max-w-md mx-auto mb-10">
            {/* Pointer/Arrow at top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
              <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-primary drop-shadow-lg" />
            </div>

            {/* Wheel */}
            <div className="relative w-full aspect-square">
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full drop-shadow-xl"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: isSpinning ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
                }}
              >
                {/* Draw segments */}
                {segments.map((segment, index) => {
                  const angle = (360 / segments.length) * index;
                  const nextAngle = (360 / segments.length) * (index + 1);
                  const startRad = (angle - 90) * (Math.PI / 180);
                  const endRad = (nextAngle - 90) * (Math.PI / 180);
                  
                  const x1 = 100 + 95 * Math.cos(startRad);
                  const y1 = 100 + 95 * Math.sin(startRad);
                  const x2 = 100 + 95 * Math.cos(endRad);
                  const y2 = 100 + 95 * Math.sin(endRad);
                  
                  const largeArc = 360 / segments.length > 180 ? 1 : 0;
                  
                  return (
                    <g key={index}>
                      <path
                        d={`M 100 100 L ${x1} ${y1} A 95 95 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={segmentColors[index]}
                        stroke="white"
                        strokeWidth="2"
                      />
                      <text
                        x="100"
                        y="100"
                        fill="white"
                        fontSize="10"
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${angle + 360 / segments.length / 2} 100 100) translate(0 -60)`}
                        style={{ pointerEvents: 'none' }}
                      >
                        {segment}
                      </text>
                    </g>
                  );
                })}
                
                {/* Center circle */}
                <circle cx="100" cy="100" r="15" fill="white" stroke="oklch(var(--primary))" strokeWidth="3" />
                <circle cx="100" cy="100" r="8" fill="oklch(var(--primary))" />
              </svg>
            </div>
          </div>

          {/* Spins Remaining */}
          <div className="text-center mb-8">
            <p className="text-lg md:text-xl text-muted-foreground mb-2">
              Spins Remaining: <span className="font-bold text-primary">{spinsRemaining}</span>
            </p>
            <p className="text-sm text-muted-foreground italic">
              (2 free spins per session)
            </p>
          </div>

          {/* Spin Button */}
          <div className="text-center mb-8">
            <Button
              onClick={handleSpin}
              disabled={spinsRemaining <= 0 || isSpinning}
              size="lg"
              className="text-lg px-10 py-6 shadow-romantic"
            >
              {isSpinning ? 'Spinning...' : spinsRemaining > 0 ? 'Spin the Wheel!' : 'No Spins Left'}
            </Button>
          </div>

          {/* Result Display */}
          {result && !isSpinning && (
            <div className="text-center animate-fade-in">
              <Card className="inline-block shadow-romantic border-primary/40 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-8">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <Heart className="w-8 h-8 text-primary fill-primary" />
                    <h3 className="text-3xl font-serif font-bold text-primary">You Won!</h3>
                    <Heart className="w-8 h-8 text-primary fill-primary" />
                  </div>
                  <p className="text-2xl font-semibold text-foreground capitalize">
                    {result}
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Instructions */}
          <div className="mt-12 text-center text-sm text-muted-foreground space-y-2">
            <p>Spin the wheel to discover your surprise gift!</p>
            <p className="italic">Each session gives you 2 free spins.</p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
