/** The GID diamond mark. */
export function Diamond({ size, color = 'currentColor', strokeWidth = 1.5 }: { size: number; color?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" aria-hidden="true">
      <path d="M9 5h14l7 8.2L16 28 2 13.2z" fill={color} fillOpacity=".14" stroke="none" />
      <path d="M12.6 13.2h6.8L16 28zM9 5h7l-3.4 8.2zM23 5l7 8.2H19.4z" fill={color} fillOpacity=".26" stroke="none" />
      <path d="M9 5h14l7 8.2L16 28 2 13.2z" />
      <path d="M2 13.2h28M9 5l3.6 8.2L16 5l3.4 8.2L23 5M12.6 13.2 16 28l3.4-14.8" />
    </svg>
  );
}
