export function hasPlaceholder(...values: (string | null | undefined)[]) {
  return values.some(value => value?.includes('PLACEHOLDER'))
}
