import React from "react";
import { motion } from "framer-motion";

interface ScoreDialProps {
  score: number;
}

export const ScoreDial: React.FC<ScoreDialProps> = ({ score }) => {
  const getScoreColor = (s: number) => {
    if (s >= 90) return "#2B6CB0"; // score-excellent
    if (s >= 75) return "#38A169"; // score-good
    if (s >= 55) return "#D69E2E"; // score-fair
    if (s >= 30) return "#DD6B20"; // score-poor
    return "#E53E3E"; // score-offbrand
  };

  const getScoreLabel = (s: number) => {
    if (s >= 90) return "Excellent";
    if (s >= 75) return "Good";
    if (s >= 55) return "Fair";
    if (s >= 30) return "Poor";
    return "Off-Brand";
  };

  const color = getScoreColor(score);
  const label = getScoreLabel(score);
  
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative w-48 h-48">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r={radius}
            fill="transparent"
            stroke="#E2E8F0"
            strokeWidth="12"
          />
          <motion.circle
            cx="96"
            cy="96"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth="12"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-0">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl font-extrabold tracking-tighter"
            style={{ color }}
          >
            {score}
          </motion.span>
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-2xl font-bold" style={{ color }}>{label}</h3>
        <p className="text-sm text-text-secondary font-medium">Consistency Score</p>
      </div>
    </div>
  );
};
