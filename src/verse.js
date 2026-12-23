export const HOLD = 3300;
export const waitLeft = (now, shown, skipped, linked) => skipped || linked ? 0 : Math.max(0, HOLD - (now - shown));
