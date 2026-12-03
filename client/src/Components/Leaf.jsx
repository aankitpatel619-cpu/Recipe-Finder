import { Box } from "@mui/material";

/**
 * Decorative leaf shapes used in the hero sections and banners.
 * They are purely visual, so they are hidden from screen readers.
 */
export const Leaf = ({ size = 40, color = "#6ea63a", rotate = 0, sx = {} }) => (
  <Box
    component="svg"
    viewBox="0 0 100 100"
    width={size}
    height={size}
    aria-hidden="true"
    sx={{ position: "absolute", pointerEvents: "none", transform: `rotate(${rotate}deg)`, ...sx }}
  >
    <path d="M50 96C18 72 14 34 50 4c36 30 32 68 0 92Z" fill={color} />
    <path d="M50 92V24" stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeLinecap="round" />
  </Box>
);

/** A stem with several leaves, like the sprigs in the mockup */
export const LeafSprig = ({ size = 120, color = "#5f9a2f", rotate = 0, sx = {} }) => (
  <Box
    component="svg"
    viewBox="0 0 120 160"
    width={size}
    height={size * (160 / 120)}
    aria-hidden="true"
    sx={{ position: "absolute", pointerEvents: "none", transform: `rotate(${rotate}deg)`, ...sx }}
  >
    <path d="M60 156C60 110 62 70 74 20" stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <g fill={color}>
      <path d="M62 120c-24-2-38-18-40-40 24 0 40 14 40 40Z" />
      <path d="M64 96c22-4 34-20 34-40-22 2-36 16-34 40Z" />
      <path d="M60 70C38 64 28 48 30 28c22 4 34 20 30 42Z" />
      <path d="M70 46c16-6 24-18 24-34-16 4-26 16-24 34Z" />
    </g>
  </Box>
);

export default Leaf;
