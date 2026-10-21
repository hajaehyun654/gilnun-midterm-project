/** Leave room for an icon and wrapping labels without restricting system font scaling. */
export function tabBarHeight(fontScale: number, bottomInset: number): number {
  const scale = Number.isFinite(fontScale) ? Math.max(1, fontScale) : 1;
  return Math.ceil(56 + 44 * (scale - 1) + Math.max(0, bottomInset));
}
