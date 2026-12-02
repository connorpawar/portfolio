import React from "react";

// Restroom-sign style pictograms. Arms are separate shapes that pivot at the
// shoulder: angle 0 = hanging straight down, larger = raised outward/up.

type FigureProps = {
  color: string;
  armAngle: number;
  // Arm facing away from the partner; defaults to matching armAngle.
  outerArmAngle?: number;
  height: number;
};

const ARM_W = 8;
const ARM_L = 36;
const VIEW_W = 60;
const VIEW_H = 120;
const ARM_TRANSITION = "transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)";

// SVG rotate() is clockwise with y pointing down, so rotating the left arm
// positively swings it out to the left; the right arm mirrors it.
const Arm: React.FC<{
  x: number;
  y: number;
  angle: number;
  side: "left" | "right";
}> = ({ x, y, angle, side }) => (
  <g transform={`translate(${x} ${y})`}>
    <g
      style={{
        transform: `rotate(${side === "left" ? angle : -angle}deg)`,
        // pivot on the rounded shoulder end of the arm
        transformBox: "fill-box",
        transformOrigin: `50% ${ARM_W / 2}px`,
        transition: ARM_TRANSITION,
      }}
    >
      <rect
        x={-ARM_W / 2}
        y={-ARM_W / 2}
        width={ARM_W}
        height={ARM_L}
        rx={ARM_W / 2}
      />
    </g>
  </g>
);

export const ManFigure: React.FC<FigureProps> = ({
  color,
  armAngle,
  outerArmAngle = armAngle,
  height,
}) => (
  <svg
    viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
    height={height}
    width={(height * VIEW_W) / VIEW_H}
    style={{ overflow: "visible", display: "block" }}
    aria-hidden
  >
    <g fill={color}>
      {/* arms first so the torso hides the shoulder joints */}
      <Arm x={21} y={32} angle={outerArmAngle} side="left" />
      <Arm x={39} y={32} angle={armAngle} side="right" />
      <circle cx={30} cy={12} r={10} />
      <rect x={17} y={26} width={26} height={44} rx={7} />
      <rect x={18.5} y={62} width={10} height={54} rx={5} />
      <rect x={31.5} y={62} width={10} height={54} rx={5} />
    </g>
  </svg>
);

export const WomanFigure: React.FC<FigureProps> = ({
  color,
  armAngle,
  outerArmAngle = armAngle,
  height,
}) => (
  <svg
    viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
    height={height}
    width={(height * VIEW_W) / VIEW_H}
    style={{ overflow: "visible", display: "block" }}
    aria-hidden
  >
    <g fill={color}>
      <Arm x={22} y={32} angle={armAngle} side="left" />
      <Arm x={38} y={32} angle={outerArmAngle} side="right" />
      <circle cx={30} cy={12} r={10} />
      <rect x={20.5} y={74} width={8} height={42} rx={4} />
      <rect x={31.5} y={74} width={8} height={42} rx={4} />
      {/* dress */}
      <path d="M24 26 H36 Q42 26 43.5 32 L52 74 Q53 80 47 80 H13 Q7 80 8 74 L16.5 32 Q18 26 24 26 Z" />
    </g>
  </svg>
);
