export const sequenceConfig = {
  basePath: "/sequence",
  frameCount: 85,
  fps: 25,
  frameName: (i: number) => `frame-${String(i).padStart(4, "0")}.webp`,
};
