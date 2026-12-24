import React from "react";

// Pictogram pets in the same flat, one-colour style as the figures. Both
// appear once the countdown ends: the dog trots in from the right and hops
// when it arrives; the cat strolls in from the left a beat later. Each is
// drawn side-on facing the couple.

type PetProps = { color: string; height: number };

const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const ENTER = "cubic-bezier(0.22, 0.8, 0.3, 1)";

const DOG_DELAY = 0.7;
const DOG_RUN = 1.6;
const DOG_STRIDE = 0.2;
const CAT_DELAY = 1.1;
const CAT_WALK = 2.2;
const CAT_STEP = 0.36;

const css = `
  @keyframes petInRight { from { transform: translateX(60vw); } }
  @keyframes petInLeft  { from { transform: translateX(-60vw); } }
  @keyframes petBob {
    50% { transform: translateY(-3px); }
  }
  @keyframes petHop {
    40% { transform: translateY(-14px); }
  }
  @keyframes petLeg {
    from { transform: rotate(22deg); }
    to   { transform: rotate(-22deg); }
  }
  @keyframes petWag {
    from { transform: rotate(-20deg); }
    to   { transform: rotate(30deg); }
  }
  @keyframes petSwish {
    50% { transform: rotate(12deg); }
  }
  .pet-leg, .pet-tail { transform-box: fill-box; }
  .pet-leg { transform-origin: 50% 0; }

  .dog-in {
    animation: petInRight ${DOG_RUN}s ${ENTER} ${DOG_DELAY}s backwards;
  }
  .dog-body {
    animation:
      petBob ${DOG_STRIDE}s ease-in-out ${DOG_DELAY}s ${DOG_RUN / DOG_STRIDE},
      petHop 0.6s ${SPRING} ${DOG_DELAY + DOG_RUN}s;
  }
  .dog-leg-a { animation: petLeg ${DOG_STRIDE / 2}s ease-in-out ${DOG_DELAY}s ${
  (DOG_RUN / DOG_STRIDE) * 2
} alternate; }
  .dog-leg-b { animation: petLeg ${DOG_STRIDE / 2}s ease-in-out ${DOG_DELAY}s ${
  (DOG_RUN / DOG_STRIDE) * 2
} alternate-reverse; }
  .dog-tail {
    transform-origin: 50% 100%;
    animation: petWag 0.18s ease-in-out ${DOG_DELAY}s infinite alternate;
  }

  .cat-in {
    animation: petInLeft ${CAT_WALK}s ${ENTER} ${CAT_DELAY}s backwards;
  }
  .cat-body {
    animation: petBob ${CAT_STEP / 2}s ease-in-out ${CAT_DELAY}s ${
  (CAT_WALK / CAT_STEP) * 2
};
  }
  .cat-leg-a { animation: petLeg ${CAT_STEP / 2}s ease-in-out ${CAT_DELAY}s ${
  (CAT_WALK / CAT_STEP) * 2
} alternate; }
  .cat-leg-b { animation: petLeg ${CAT_STEP / 2}s ease-in-out ${CAT_DELAY}s ${
  (CAT_WALK / CAT_STEP) * 2
} alternate-reverse; }
  .cat-tail {
    transform-origin: 100% 100%;
    animation: petSwish 2.6s ease-in-out ${CAT_DELAY}s infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .dog-in, .dog-body, .cat-in, .cat-body, .pet-leg { animation: none; }
    .dog-tail { animation-duration: 0.6s; }
  }
`;

const svgProps = (viewBox: string, vw: number, vh: number, height: number) => ({
  viewBox,
  height,
  width: (height * vw) / vh,
  style: { overflow: "visible", display: "block" } as React.CSSProperties,
  "aria-hidden": true,
});

// Ears are stroked in the fill colour with round joins to soften the points.
export const Dog: React.FC<PetProps> = ({ color, height }) => (
  <div className="dog-in">
    <style>{css}</style>
    <div className="dog-body">
      <svg {...svgProps("-2 -10 82 76", 82, 76, height)}>
        <g fill={color}>
          <g transform="rotate(35 69.5 29)">
            <rect
              className="pet-tail dog-tail"
              x={67}
              y={19}
              width={5}
              height={11}
              rx={2.5}
            />
          </g>
          <rect x={26} y={25} width={45} height={22} rx={11} />
          <rect
            className="pet-leg dog-leg-a"
            x={28}
            y={38}
            width={7}
            height={26}
            rx={3.5}
          />
          <rect
            className="pet-leg dog-leg-b"
            x={37}
            y={38}
            width={7}
            height={26}
            rx={3.5}
          />
          <rect
            className="pet-leg dog-leg-b"
            x={55}
            y={38}
            width={7}
            height={26}
            rx={3.5}
          />
          <rect
            className="pet-leg dog-leg-a"
            x={63}
            y={38}
            width={7}
            height={26}
            rx={3.5}
          />
          <g stroke={color} strokeWidth={3} strokeLinejoin="round">
            <path d="M13 13 L11.5 0 L22 8 Z" />
            <path d="M25 8 L30.5 -2 L33 13 Z" />
          </g>
          <circle cx={22} cy={21} r={14} />
          <rect x={6} y={19} width={13} height={10} rx={5} />
        </g>
      </svg>
    </div>
  </div>
);

export const Cat: React.FC<PetProps> = ({ color, height }) => (
  <div className="cat-in">
    <style>{css}</style>
    <div className="cat-body">
      <svg {...svgProps("0 -6 72 54", 72, 54, height)}>
        <g fill={color}>
          <path
            className="pet-tail cat-tail"
            d="M15 27 Q3 24 4 10 Q5 4 9 6"
            fill="none"
            stroke={color}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <rect x={12} y={19} width={40} height={17} rx={8.5} />
          <rect
            className="pet-leg cat-leg-a"
            x={14}
            y={30}
            width={5}
            height={17}
            rx={2.5}
          />
          <rect
            className="pet-leg cat-leg-b"
            x={22}
            y={30}
            width={5}
            height={17}
            rx={2.5}
          />
          <rect
            className="pet-leg cat-leg-b"
            x={39}
            y={30}
            width={5}
            height={17}
            rx={2.5}
          />
          <rect
            className="pet-leg cat-leg-a"
            x={47}
            y={30}
            width={5}
            height={17}
            rx={2.5}
          />
          <g stroke={color} strokeWidth={2.5} strokeLinejoin="round">
            <path d="M47 9 L48 -3 L56 6 Z" />
            <path d="M57 6 L64 -3 L65 10 Z" />
          </g>
          <circle cx={56} cy={15} r={10.5} />
        </g>
      </svg>
    </div>
  </div>
);
