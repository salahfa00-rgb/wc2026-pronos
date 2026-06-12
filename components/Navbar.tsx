'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navbar() {
  const { profile, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const links = [
    { href: '/dashboard', label: 'Groupes' },
    { href: '/matches', label: 'Matchs' },
    { href: '/profile', label: 'Profil' },
  ];

  return (
    <header className="pitch-pattern sticky top-0 z-20 border-b border-white/10 text-white">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/dashboard" className="font-extrabold text-lg tracking-tight flex items-center gap-2">
          ⚽ <span>Pronos 2026</span>
        </Link>

        <nav className="hidden sm:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                pathname?.startsWith(l.href)
                  ? 'bg-white/20 text-white'
                  : 'text-white/80 hover:bg-white/10'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {profile && (
            <span className="hidden sm:inline text-sm font-semibold bg-white/10 px-3 py-1.5 rounded-lg">
              {profile.pseudo}
            </span>
          )}
          <ThemeToggle />
          <button onClick={handleLogout} className="btn-secondary !border-white/30 !text-white !px-3 !py-2 text-sm">
            Déconnexion
          </button>
        </div>
      </div>

      <nav className="sm:hidden flex justify-around border-t border-white/10 text-sm">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`flex-1 text-center py-2 font-medium ${
              pathname?.startsWith(l.href) ? 'bg-white/20' : 'text-white/80'
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
