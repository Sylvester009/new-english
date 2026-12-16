import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock3, ShieldCheck, ShoppingBasket } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[min(760px,calc(100svh-4.5rem))] items-center overflow-hidden bg-[#fff8f1]">
      <div className="absolute inset-0 -z-20">
        <Image
          alt="Freshly baked artisan bread on a rustic wooden table"
          className="object-cover object-center"
          fill
          priority
          sizes="100vw"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoNsVV90XHu8GT7oF8bpo6ZsQXNiZU7cVJRqW1ZQqX-_BimVVMWmdMWEkCyCJ2L8QsoPZpzpUfT2FbD9g46Ube-Fum2DovqcaG4LXNAPQUB6Q1djsRu4DVaU4nv74diK7W8fK5uLwDscjPwjimVZBwKyDQ0reqzOwEkmHDXyTglPiALRqtcJCKtKkIY70DbDPBX336kXOCDdLbVA8dqUMNnyr2rcYVAEnrqd9GtughSaglfzKnrIULTVRhl8XK6DRrgXN8Vu_FRAI"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#fff8f1] via-[#fff8f1]/95 to-[#fff8f1]/35 md:via-[#fff8f1]/85 md:to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#974400]/15 bg-white/75 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#974400] shadow-sm backdrop-blur">
            <span className="size-2 rounded-full bg-[#d69a26]" />
            Ibadan’s neighbourhood bakery & supermarket
          </div>
          <h1 className="max-w-3xl font-['Noto_Serif'] text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-[#24190f] sm:text-5xl md:text-6xl lg:text-7xl">
            Good food. Thoughtfully chosen.{' '}
            <span className="text-[#974400]">Ready for your home.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#665347] sm:text-lg">
            From warm, oven-fresh bread and pastries to everyday groceries and
            home essentials, find the things your family reaches for most.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#974400] px-7 text-sm font-bold text-white shadow-xl shadow-[#974400]/20 transition hover:-translate-y-0.5 hover:bg-[#7d3800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#974400] focus-visible:ring-offset-2"
              href="/store"
            >
              <ShoppingBasket className="size-5" />
              Explore the store
              <ArrowRight className="size-4" />
            </Link>
            <Link
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#974400]/25 bg-white/75 px-7 text-sm font-bold text-[#713500] backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#974400] focus-visible:ring-offset-2"
              href="/store"
            >
              Browse fresh bakery
            </Link>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-[#974400]/15 pt-6">
            <div className="flex items-start gap-2">
              <Clock3 className="mt-0.5 size-4 shrink-0 text-[#974400]" />
              <span className="text-xs font-semibold leading-5 text-[#665347] sm:text-sm">Freshly prepared</span>
            </div>
            <div className="flex items-start gap-2">
              <ShoppingBasket className="mt-0.5 size-4 shrink-0 text-[#974400]" />
              <span className="text-xs font-semibold leading-5 text-[#665347] sm:text-sm">Everyday essentials</span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#974400]" />
              <span className="text-xs font-semibold leading-5 text-[#665347] sm:text-sm">Quality you trust</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
