// retune if the portrait photo changes
export const HERO_CONFIG = {
  portraitAspectRatio: 1049 / 1800,
  // Measured from public/images/neha.webp lower torso band
  torsoCenterFraction: 0.54,
  torsoWidthFraction: 0.72,
  // Subtle edge overlap on the last "A" of NEHA and first "N" of NEZLI
  hiddenFraction: 0.16,
  // Target cap height as a fraction of hero height (~32-36% so name + buttons/copy sit cleanly below portrait head)
  targetCapHeightFraction: 0.34,
  // League Gothic cap-height to font-size ratio
  capHeightRatio: 0.82,
  // Maximum total headline width as a fraction of viewport width
  maxWidthFraction: 0.96,
  // Face region fraction of hero (must remain clear of text/buttons)
  FACE_BOX: {
    xMin: 0.43,
    xMax: 0.57,
    yMin: 0.25,
    yMax: 0.52,
  },
} as const;
