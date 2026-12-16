'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogIn, LogOut, ShoppingBag, UserPlus, UserRound } from 'lucide-react';
import useUser from '@/hooks/useUser';
import { logout } from '../lib/session';

export default function Header() {
  const pathname = usePathname();
  const { loading, currentUser } = useUser();
  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-50 border-b border-[#974400]/10 bg-[#fffdf8]/95 shadow-sm shadow-[#4a2c16]/5 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          aria-label="New English home"
          className="font-['Noto_Serif'] text-2xl font-bold tracking-tight text-[#974400] sm:text-[1.75rem]"
          href="/"
        >
          New English<span className="text-[#d69a26]">.</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <Link
            className={`text-sm font-semibold transition-colors hover:text-[#974400] ${isHome ? 'text-[#974400]' : 'text-[#564338]'}`}
            href="/"
          >
            Home
          </Link>
          <Link
            className={`text-sm font-semibold transition-colors hover:text-[#974400] ${pathname.startsWith('/store') ? 'text-[#974400]' : 'text-[#564338]'}`}
            href="/store"
          >
            Shop
          </Link>
          <Link
            className="text-sm font-semibold text-[#564338] transition-colors hover:text-[#974400]"
            href="/#our-story"
          >
            Our story
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            aria-label="Browse the store"
            className="inline-flex size-10 items-center justify-center rounded-full border border-[#974400]/15 text-[#974400] transition hover:bg-[#974400]/5 md:hidden"
            href="/store"
          >
            <ShoppingBag className="size-5" />
          </Link>

          {loading ? (
            <div aria-label="Loading account" className="size-10 animate-pulse rounded-full bg-[#974400]/10" />
          ) : currentUser ? (
            <div className="flex items-center gap-2">
              <div className="hidden text-right sm:block">
                <p className="max-w-36 truncate text-sm font-semibold text-[#3b2a1f]">
                  {currentUser.name || 'Your account'}
                </p>
                <p className="max-w-36 truncate text-xs text-[#8a7266]">
                  {currentUser.email}
                </p>
              </div>
              <button
                aria-label="Sign out"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#974400]/20 px-3 text-sm font-semibold text-[#974400] transition hover:bg-[#974400]/5"
                onClick={() => void logout()}
                type="button"
              >
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          ) : (
            <>
              <Link
                className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#564338] transition hover:bg-[#974400]/5 sm:inline-flex"
                href="/login"
              >
                <LogIn className="size-4" />
                Sign in
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-[#974400] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#974400]/15 transition hover:-translate-y-0.5 hover:bg-[#7d3800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#974400] focus-visible:ring-offset-2"
                href="/signup"
              >
                <UserPlus className="size-4 sm:hidden" />
                <UserRound className="hidden size-4 sm:block" />
                <span>Join us</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
