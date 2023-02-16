export const lerp = (start: number, end: number, progress: number) => {
  return (1 - progress) * start + progress * end;
};
