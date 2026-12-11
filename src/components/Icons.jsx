const S = ({ children, size = 18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>{children}</svg>
)
export const SearchIcon = (p) => <S {...p}><circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M10 7v6M7 10h6" /></S>
export const ChevronDown = (p) => <S {...p}><path d="M6 9l6 6 6-6" /></S>
export const ChevronUp = (p) => <S {...p}><path d="M6 15l6-6 6 6" /></S>
export const TvIcon = (p) => <S {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 3l4 4 4-4" /></S>
export const LockIcon = (p) => <S {...p} fill="currentColor" stroke="none"><path d="M7 10V7a5 5 0 0110 0v3h1a1 1 0 011 1v10a1 1 0 01-1 1H6a1 1 0 01-1-1V11a1 1 0 011-1h1zm2 0h6V7a3 3 0 00-6 0v3z" /></S>
export const BallIcon = (p) => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8l3.5 2.5-1.3 4h-4.4l-1.3-4z" fill="currentColor" /><path d="M12 3v5M20.5 9.5l-5 1M18 19l-3.8-4.5M6 19l3.8-4.5M3.5 9.5l5 1" /></S>
export const BoxingIcon = (p) => <S {...p}><path d="M6 11V7a4 4 0 014-4h4a5 5 0 015 5v4a4 4 0 01-4 4H9a3 3 0 01-3-3z" /><path d="M8 16v5h9v-5M10 8h5" /></S>
export const DiceIcon = (p) => <S {...p} fill="#c4161c" stroke="none"><circle cx="7" cy="7" r="3" /><circle cx="17" cy="7" r="3" fill="#222" /><circle cx="7" cy="17" r="3" fill="#222" /><circle cx="17" cy="17" r="3" /><circle cx="12" cy="12" r="2" fill="#222" /></S>
export const PadIcon = (p) => <S {...p} fill="currentColor" stroke="none"><path d="M7 6h10a5 5 0 015 5v3a3 3 0 01-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 012 14v-3a5 5 0 015-5zm0 3v2H5v2h2v2h2v-2h2v-2H9V9H7zm9 1a1 1 0 100 2 1 1 0 000-2zm2 2a1 1 0 100 2 1 1 0 000-2z" /></S>
