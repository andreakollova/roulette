export function DecorativeDivider() {
  return (
    <div className="flex items-center gap-3 py-2">
      <div className="flex-1 h-px" style={{ background: '#E5E0D7' }} />
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
          d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z"
          fill="#B51D28"
        />
      </svg>
      <div className="flex-1 h-px" style={{ background: '#E5E0D7' }} />
    </div>
  );
}
