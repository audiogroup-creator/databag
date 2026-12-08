// Window-size layout for iPhone, iPad, and iPhone Duo.
//
// Apple's size classes, not the device model, decide the layout. The Duo's
// outer display is compact in both orientations (466 x 678 and 678 x 466
// points). Its inner display is regular x regular in both orientations
// (669 x 951 and 951 x 669). Split View on the inner display can be as
// narrow as about a third of that. React Native does not expose the trait
// collection, so this uses the same boundary in points: wide enough for a
// sidebar and tall enough that the sidebar is not a landscape phone.

export const WIDE_LAYOUT_MIN_WIDTH = 600;
export const WIDE_LAYOUT_MIN_HEIGHT = 520;

export function layoutForWindow(width: number, height: number): 'large' | 'small' {
  if (width >= WIDE_LAYOUT_MIN_WIDTH && height >= WIDE_LAYOUT_MIN_HEIGHT) {
    return 'large';
  }
  return 'small';
}

// Extra space inserted under the composer while the keyboard is open.
// `reservedBottom` is padding the screen already keeps (the tab bar, or a
// safe-area inset that is still applied). The result is capped so a short
// window, such as the Duo cover display, still shows the header and the field.
export function composerLift({
  windowHeight,
  keyboardHeight,
  keyboardOffset,
  reservedBottom,
}: {
  windowHeight: number;
  keyboardHeight: number;
  keyboardOffset: number;
  reservedBottom: number;
}): number {
  const lifted = keyboardHeight > 0 ? Math.max(0, keyboardHeight - reservedBottom) : 0;
  const proposed = keyboardOffset + lifted;
  if (!(windowHeight > 0)) {
    return proposed;
  }
  const minimumVisible = 220;
  const maxSpacer = Math.max(0, windowHeight - reservedBottom - minimumVisible);
  return Math.min(proposed, maxSpacer);
}
