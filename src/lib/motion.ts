export const EASE_UI = [0.23, 1, 0.32, 1] as const;

export const NAV_SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 32,
} as const;

export const MODAL_SPRING = {
  type: "spring",
  stiffness: 360,
  damping: 28,
  mass: 0.85,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  margin: "0px 0px -80px 0px",
} as const;
