"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";

interface Protocol {
  id: number;
  name: string;
  action: string;
  url: string;
  type: "link" | "email" | "download";
}

const protocols: Protocol[] = [
  {
    id: 1,
    name: "Email",
    action: "majid@example.com",
    url: "mailto:majid@example.com",
    type: "email",
  },
  {
    id: 2,
    name: "GitHub",
    action: "View Profile",
    url: "https://github.com/username",
    type: "link",
  },
  {
    id: 3,
    name: "LinkedIn",
    action: "Connect",
    url: "https://linkedin.com/in/username",
    type: "link",
  },
  {
    id: 4,
    name: "Resume",
    action: "Download",
    url: "/resume.pdf",
    type: "download",
  },
];

function ProgressBar({ progress }: { progress: number }) {
  const filled = Math.floor((progress / 100) * 20);
  const empty = 20 - filled;

  return (
    <span className="text-green-400">
      {"█".repeat(filled)}
      <span className="text-green-400/30">{"░".repeat(empty)}</span>
      <span className="text-muted-foreground ml-2">{progress}%</span>
    </span>
  );
}

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [selectedProtocol, setSelectedProtocol] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "idle"
  >("idle");

  // Animation sequence when in view
  useEffect(() => {
    if (!isInView) return;

    // Stage 0: Set initial connection status
    const timer0 = setTimeout(() => setConnectionStatus("connecting"), 0);

    // Stage 1: Show command
    const timer1 = setTimeout(() => setStage(1), 300);

    // Stage 2: Start progress bar
    const timer2 = setTimeout(() => setStage(2), 800);

    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 5;
      });
    }, 80);

    // Stage 3: Connection established
    const timer3 = setTimeout(() => {
      setStage(3);
      setConnectionStatus("connected");
    }, 2500);

    // Stage 4: Show protocols
    const timer4 = setTimeout(() => setStage(4), 3000);

    // Stage 5: Show input
    const timer5 = setTimeout(() => setStage(5), 3500);

    return () => {
      clearTimeout(timer0);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearInterval(progressInterval);
    };
  }, [isInView]);

  const handleProtocolSelect = (protocol: Protocol) => {
    setSelectedProtocol(protocol.id);
    setInputValue(protocol.id.toString());

    // Delay before opening link for visual feedback
    setTimeout(() => {
      if (protocol.type === "download") {
        window.open(protocol.url, "_blank");
      } else {
        window.open(protocol.url, "_blank");
      }
    }, 300);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const num = parseInt(inputValue);
      if (num >= 1 && num <= 4) {
        handleProtocolSelect(protocols[num - 1]);
      }
    }
  };

  return (
    <div ref={containerRef} className="mx-auto max-w-2xl px-4">
      <Card className="border-green-500/20 bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 md:p-8 font-mono text-sm">
          {/* SSH Command */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 1 ? 1 : 0 }}
            className="mb-4"
          >
            <span className="text-green-400">$</span>{" "}
            <span className="text-foreground">ssh</span>{" "}
            <span className="text-green-400">connect</span>
            <span className="text-muted-foreground">@</span>
            <span className="text-green-400">majid.dev</span>
          </motion.div>

          {/* Connection status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 2 ? 1 : 0 }}
            className="mb-2"
          >
            <span className="text-muted-foreground">
              {connectionStatus === "connected"
                ? "Connection established."
                : "Establishing secure connection..."}
            </span>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 2 && stage < 3 ? 1 : 0 }}
            className="mb-4 h-5"
          >
            <ProgressBar progress={progress} />
          </motion.div>

          {/* Connection established messages */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 10 }}
            transition={{ duration: 0.3 }}
            className="mb-6 space-y-1"
          >
            <p className="text-green-400">
              <span className="text-muted-foreground">&gt;</span> Connection
              established.
            </p>
            <p className="text-green-400">
              <span className="text-muted-foreground">&gt;</span> Available
              communication protocols:
            </p>
          </motion.div>

          {/* Protocol list */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 4 ? 1 : 0 }}
            className="mb-6 space-y-2 pl-2"
          >
            {protocols.map((protocol, index) => (
              <motion.button
                key={protocol.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: stage >= 4 ? 1 : 0,
                  x: stage >= 4 ? 0 : -20,
                }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                onClick={() => handleProtocolSelect(protocol)}
                className={`
                  block w-full text-left py-1.5 px-3 rounded transition-all duration-200
                  hover:bg-green-500/10 hover:border-l-2 hover:border-green-500
                  ${selectedProtocol === protocol.id ? "bg-green-500/20 border-l-2 border-green-500" : "border-l-2 border-transparent"}
                `}
              >
                <span className="text-muted-foreground">[</span>
                <span className="text-green-400">{protocol.id}</span>
                <span className="text-muted-foreground">]</span>
                <span className="text-foreground ml-2">{protocol.name}</span>
                <span className="text-muted-foreground mx-3">→</span>
                <span className="text-green-400/80">{protocol.action}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Input prompt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 5 ? 1 : 0 }}
            className="flex items-center gap-2"
          >
            <span className="text-foreground">Select protocol</span>
            <span className="text-muted-foreground">[1-4]:</span>
            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={1}
                className="w-8 bg-transparent border-none outline-none text-green-400 caret-green-400"
                autoComplete="off"
              />
              {!inputValue && (
                <span className="absolute left-0 top-0 w-2 h-5 bg-green-400 animate-pulse" />
              )}
            </div>
          </motion.div>

          {/* Connection indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 3 ? 1 : 0 }}
            className="mt-6 pt-4 border-t border-green-500/20 flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-muted-foreground">
                Secure connection active
              </span>
            </div>
            <span className="text-muted-foreground">
              ping: <span className="text-green-400">24ms</span>
            </span>
          </motion.div>
        </div>
      </Card>

      {/* Alternative contact hint */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 4 }}
        className="text-center mt-6 text-xs text-muted-foreground font-mono"
      >
        <span className="text-green-400/60">~</span> Click a protocol or type
        its number to connect
      </motion.p>
    </div>
  );
}
