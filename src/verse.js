export const LOAD = 6.9e6;                       // bytes of map data the page waits for, for the loading bar
export const HOLD = 3300;
export const waitLeft = (now, shown, skipped, linked) => skipped || linked ? 0 : Math.max(0, HOLD - (now - shown));
