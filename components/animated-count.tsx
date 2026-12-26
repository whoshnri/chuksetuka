export function AnimatedCount({ value, label }: { value: number; label: string }) {
  return <strong aria-label={label}>{value}+</strong>
}
