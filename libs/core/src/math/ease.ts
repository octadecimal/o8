export const ease = {
  inOut: (t: number) => {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
  },

  sigmoid: (t: number, strength: number = 10) => {
    return 1 / (1 + Math.exp(-strength * (t - 0.5)));
  },
};
