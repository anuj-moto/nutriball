export default function SmileUnderline({ className = '', color = 'currentColor', strokeWidth = 4 }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 40"
      fill="none"
      preserveAspectRatio="none"
      className={className}
    >
      <path
        d="M8 14 C 60 32, 140 38, 200 26 S 286 10, 292 14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M14 22 C 70 36, 150 40, 210 30"
        stroke={color}
        strokeWidth={Math.max(strokeWidth - 2, 1.5)}
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  )
}
