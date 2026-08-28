"use client";

import { motion } from "framer-motion";

export default function CircuitBackground() {
  const traces = [
    "M 40 260 L 160 260 L 200 200 L 340 200",
    "M 40 340 L 140 340 L 180 400 L 340 400",
    "M 40 120 L 220 120 L 260 170 L 340 200",
    "M 660 200 L 560 200 L 520 260 L 340 200",
    "M 660 340 L 540 340 L 500 300 L 340 300",
    "M 660 100 L 480 100 L 440 150 L 340 200",
  ];

  const nodes = [
    { cx: 40, cy: 260 },
    { cx: 40, cy: 340 },
    { cx: 40, cy: 120 },
    { cx: 660, cy: 200 },
    { cx: 660, cy: 340 },
    { cx: 660, cy: 100 },
    { cx: 340, cy: 200 },
  ];

  return (
    <svg
      viewBox="0 0 700 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      {}
      {traces.map((d, i) => (
        <path
          key={`static-${i}`}
          d={d}
          stroke="currentColor"
          strokeOpacity={0.14}
          strokeWidth={1.5}
          className="text-trace"
        />
      ))}

      {}
      {traces.map((d, i) => (
        <motion.path
          key={`pulse-${i}`}
          d={d}
          stroke="url(#pulseGradient)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray="18 400"
          initial={{ strokeDashoffset: 420 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.6,
          }}
        />
      ))}

      {}
      <motion.rect
        x={310}
        y={170}
        width={60}
        height={60}
        rx={10}
        className="fill-board-800 stroke-cyan"
        strokeWidth={1.5}
        initial={{ opacity: 0.7 }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <text
        x={340}
        y={205}
        textAnchor="middle"
        className="fill-cyan font-mono"
        fontSize="10"
      >
        CE
      </text>

      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.cx}
          cy={n.cy}
          r={4}
          className="fill-signal"
          initial={{ opacity: 0.4, scale: 0.8 }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.15, 0.8] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      <defs>
        <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
          <stop offset="50%" stopColor="#06B6D4" stopOpacity="1" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
