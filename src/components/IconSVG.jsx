/**
 * IconSVG Component
 * 
 * Implementación esta basada en el patrón de "SVG Wrapper" para React.
 * Hemos sacado la inspiración de las siquientes webs:
 * @see https://heroicons.com/ - Inspiración en la estructura de props (size, color).
 * @see https://developer.mozilla.org/en-US/docs/Web/SVG/Element/svg - Referencia de atributos SVG.
 */

const ICONS = {
  search: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M10.5 18.5a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.7 16.7 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  browse: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 7h16M4 12h16M4 17h10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  library: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M6 4h12v17l-6-3-6 3V4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  profile: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M4 21a8 8 0 0 1 16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  neoanime: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 21v-18l16 18v-18"
        stroke="#e53935"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export default function IconSVG({ name, size = 24, color, className = "", ...props }) {
  const icon = ICONS[name];

  if (!icon) {
    console.warn(`IconSVG: "${name}" not found. Available: ${Object.keys(ICONS).join(", ")}`);
    return null;
  }

  const style = color ? { color } : undefined;

  return (
    <span
      className={className}
      style={{ width: size, height: size, display: "inline-flex", ...style }}
      aria-hidden="true"
      {...props}
    >
      {icon}
    </span>
  );
}
