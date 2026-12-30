export default function VMark({ className = '', size = 26 }) {
  return (
    <svg viewBox="0 0 40 26" width={size} height={size * 0.65} className={className} aria-label="V">
      <path d="M0 0h11.2l8.4 15.6L28 0h12L25.4 26H14.4L0 0z" fill="currentColor" />
      <path d="M19.6 15.9 25.4 26H14.4l-2.7-4.9 7.9-5.2z" fill="currentColor" opacity="0" />
    </svg>
  )
}
