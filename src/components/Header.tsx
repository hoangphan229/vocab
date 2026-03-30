import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <header className="bg-dark-500 text-light px-6 py-3 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="text-xl font-bold text-light no-underline">
        <span className="border-b-2 border-primary-400 pb-0.5">Healthy</span>
      </Link>

      {/* Nav */}
      <nav className="flex items-center gap-6 a">
        <NavItem icon={<RecordIcon />} label="自分の記録" to="/" />
        <NavItem icon={<ChallengeIcon />} label="チャレンジ" to="/" />
        <NavItem icon={<NoticeIcon />} label="お知らせ" to="/" />

        {/* Hamburger */}
        <button
          className="flex flex-col gap-1.5 p-1 cursor-pointer bg-transparent border-none text-light"
          aria-label="メニュー"
        >
          <span className="block w-5 h-0.5 bg-light" />
          <span className="block w-5 h-0.5 bg-light" />
          <span className="block w-5 h-0.5 bg-light" />
        </button>
      </nav>
    </header>
  )
}

function NavItem({ icon, label, to }: { icon: React.ReactNode; label: string; to: string }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-1.5 text-sm text-light no-underline hover:text-primary-400 transition-colors"
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}

function RecordIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <line x1="9" y1="7" x2="15" y2="7" />
      <line x1="9" y1="11" x2="15" y2="11" />
      <line x1="9" y1="15" x2="13" y2="15" />
    </svg>
  )
}

function ChallengeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
    </svg>
  )
}

function NoticeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}
