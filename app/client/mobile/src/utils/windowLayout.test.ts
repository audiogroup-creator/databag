import {composerLift, layoutForWindow} from './windowLayout';

describe('layoutForWindow', () => {
  test('uses the split layout on the Duo inner display and on iPad', () => {
    expect(layoutForWindow(669, 951)).toBe('large');
    expect(layoutForWindow(951, 669)).toBe('large');
    expect(layoutForWindow(768, 1024)).toBe('large');
    expect(layoutForWindow(1024, 768)).toBe('large');
  });

  test('keeps one column on the cover display, on iPhone, and in a narrow Split View', () => {
    expect(layoutForWindow(466, 678)).toBe('small');
    expect(layoutForWindow(678, 466)).toBe('small');
    expect(layoutForWindow(402, 874)).toBe('small');
    expect(layoutForWindow(874, 402)).toBe('small');
    expect(layoutForWindow(475, 669)).toBe('small');
    expect(layoutForWindow(320, 951)).toBe('small');
  });
});

describe('composerLift', () => {
  test('sits the field above the keyboard without counting the tab bar twice', () => {
    expect(
      composerLift({
        windowHeight: 852,
        keyboardHeight: 336,
        keyboardOffset: 0,
        reservedBottom: 96,
      }),
    ).toBe(240);
  });

  test('keeps the field on screen when the cover display is short', () => {
    const lift = composerLift({
      windowHeight: 466,
      keyboardHeight: 336,
      keyboardOffset: 0,
      reservedBottom: 96,
    });
    expect(lift).toBeLessThan(240);
    expect(96 + lift).toBeLessThanOrEqual(466 - 220);
  });

  test('subtracts a safe-area inset that the parent already applied', () => {
    expect(
      composerLift({
        windowHeight: 1024,
        keyboardHeight: 340,
        keyboardOffset: 0,
        reservedBottom: 34,
      }),
    ).toBe(306);
  });
});
