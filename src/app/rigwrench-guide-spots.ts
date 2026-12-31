// Written by tools/rigwrench-guide.mjs. Don't edit it by hand.
/** Where to click in each picture: left, top, width and height, in percent. */
export const GUIDE_SPOTS = {
  start: { wide: [7.4, 31.7, 12.2, 4.9], phone: [8.3, 69.7, 36.6, 7.1] },
  checked: { wide: [40.8, 71, 17.6, 5.3], phone: [10.5, 69, 38.5, 7.9] },
  details: { wide: [85.2, 71.3, 10.7, 4.9], phone: [9.3, 69.6, 32.2, 7.1] },
  ready: { wide: [7.4, 42.6, 17.5, 4.9], phone: [8.3, 69.7, 52.6, 7.1] },
  installing: { wide: [7.4, 42.6, 26.6, 6.7], phone: [8.3, 70.6, 83.5, 5.8] },
  installed: { wide: [7.4, 71.3, 18.2, 4.9], phone: [8.3, 69.7, 54.7, 7.1] },
  configured: { wide: [7.4, 58.8, 16.2, 4.9], phone: [8.3, 69.7, 48.7, 7.1] },
  databases: { wide: [7.4, 62.9, 11.9, 4.9], phone: [8.3, 69.7, 35.8, 7.1] },
  verified: { wide: [7.4, 54.3, 26.6, 27.7], phone: [8.3, 47.7, 83.5, 36.5] },
} as const;
