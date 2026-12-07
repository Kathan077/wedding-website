export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export const staggerItemVariant = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.72, ease: LUXURY_EASE },
  },
};

