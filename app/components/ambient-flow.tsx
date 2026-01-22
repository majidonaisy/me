"use client";

import { useReducedMotion } from "framer-motion";

interface DataPacket {
  id: number;
  width: number;
  opacity: number;
  delay: number;
}

// Generate random data packets for the flow
function generatePackets(count: number): DataPacket[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    width: 30 + Math.random() * 50, // Random width between 30-80px
    opacity: 0.4 + Math.random() * 0.4, // Random opacity between 0.4-0.8
    delay: Math.random() * -20, // Random start position in animation
  }));
}

export function AmbientFlow({ side = "left" }: { side?: "left" | "right" }) {
  const shouldReduceMotion = useReducedMotion();
  const packets = generatePackets(16);

  // Don't render animation if user prefers reduced motion
  if (shouldReduceMotion) {
    return (
      <div
        className={`absolute ${side === "left" ? "left-0" : "right-0"} top-0 bottom-0 w-16 hidden lg:block`}
      >
        <div className="h-full w-px bg-gradient-to-b from-transparent via-green-500/40 to-transparent mx-auto" />
      </div>
    );
  }

  return (
    <div
      className={`absolute ${side === "left" ? "left-0" : "right-0"} top-0 bottom-0 w-24 overflow-hidden hidden lg:block pointer-events-none`}
    >
      {/* Static guide line */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-green-500/30 to-transparent" />

      {/* Flowing data packets */}
      <div className="relative h-full">
        {packets.map((packet) => (
          <div
            key={packet.id}
            className="absolute left-1/2 -translate-x-1/2 animate-flow-up"
            style={{
              animationDelay: `${packet.delay}s`,
              animationDuration: "18s",
            }}
          >
            {/* Data packet shape */}
            <div
              className="rounded-sm border border-green-400/50 bg-green-500/20"
              style={{
                width: `${packet.width}px`,
                height: "6px",
                opacity: packet.opacity,
                boxShadow:
                  "0 0 12px rgba(34, 197, 94, 0.4), 0 0 24px rgba(34, 197, 94, 0.2)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Ambient glow spots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-green-400/40 animate-pulse-glow" />
      <div
        className="absolute top-2/4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-green-400/35 animate-pulse-glow"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-3/4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-green-400/40 animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />

      {/* Fade edges */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
