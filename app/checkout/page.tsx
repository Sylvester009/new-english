'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useEffect} from 'react';
import Delivery from '../components/delivery';
import Info from '../components/info';
import Review from '../components/review';
import Payment from '../components/payment';
import Header from '../components/header';
import Footer from '../components/footer';
import {useCartStore} from '@/store/cart-store';
import {useCheckoutStore} from '@/store/checkout-store';
import useHydrated from '@/hooks/useHydrated';

export default function Checkout() {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  const step = useCheckoutStore(state => state.step);
  const items = useCartStore(state => state.items);
  const subtotal = useCartStore(state => state.subtotal);
  const subTotal = subtotal();

  useEffect(() => {
    // Remove legacy persisted checkout data that may contain card details.
    try {
      window.localStorage.removeItem('checkout-storage');
    } catch {
      // Storage can be unavailable in restricted browser contexts.
    }
  }, []);

  const hydrated = useHydrated();

  if (!hydrated) {
    return null;
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#fff8f1]">
        <Header />
        <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center">
          <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-[#fcf2e3] text-[#974400]">
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">shopping_bag</span>
          </div>
          <h1 className="font-['Noto_Serif'] text-3xl font-semibold text-[#1f1b12]">Your basket is empty</h1>
          <p className="mt-3 text-sm leading-7 text-[#665347]">Add a few items from the store before continuing to checkout.</p>
          <Link href="/store" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#974400] px-6 text-sm font-bold text-white transition hover:bg-[#7d3800]">
            Browse the store
          </Link>
        </section>
        <Footer />
      </main>
    );
  }


  return (
    <main className="max-w-full bg-[#fff8f1]">
      <Header />

      <nav aria-label="Checkout progress" className="mx-auto mb-10 max-w-3xl px-4 py-8 sm:px-6 md:py-12">
        <div className="relative flex items-center justify-between">
          <div className="absolute left-0 top-5 h-0.5 w-full -translate-y-1/2 rounded-full bg-[#ebe1d3]" />
          {[
            { label: 'Info', icon: 'person' },
            { label: 'Delivery', icon: 'local_shipping' },
            { label: 'Review', icon: 'rate_review' },
            { label: 'Payment', icon: 'payments' },
          ].map((item, index) => {
            const stepNumber = index + 1;
            const isComplete = step > stepNumber;
            const isCurrent = step === stepNumber;

            return (
              <div key={item.label} aria-current={isCurrent ? 'step' : undefined} className="relative z-10 flex flex-col items-center gap-2">
                <div className={`flex size-10 items-center justify-center rounded-full transition-colors ${isComplete ? 'bg-[#fcc340] text-[#6f5100]' : isCurrent ? 'size-12 bg-[#bb5808] text-white ring-4 ring-[#bb5808]/15' : 'bg-[#ebe1d3] text-[#8a7266]'}`}>
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    {isComplete ? 'check' : item.icon}
                  </span>
                </div>
                <span className={`text-xs font-bold tracking-wide sm:text-sm ${isCurrent ? 'text-[#974400]' : isComplete ? 'text-[#564338]' : 'text-[#8a7266]'}`}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Main Content Grid - Optimized gap and padding */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start px-4 sm:px-6 py-8 md:py-12 lg:py-10 max-w-7xl mx-auto">
        {/* Left Side: Dynamic Form */}
        <div className="lg:col-span-7 xl:col-span-8 w-full">
          {step === 1 ? (
            <Info />
          ) : step === 2 ? (
            <Delivery />
          ) : step === 3 ? (
            <Review />
          ) : step === 4 ? (
            <Payment />
          ) : (
            <Info />
          )}
        </div>

        {/* Right Side: Order Summary - Optimized card */}
        <aside className="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl p-6 sm:p-8 shadow-xl shadow-stone-900/5 sticky top-32 border border-[#ebe1d3]/50">
          <h3 className="font-['Noto_Serif'] text-xl leading-[1.4] font-semibold text-[#1f1b12] mb-6 pb-3 border-b border-[#ebe1d3]">
            Order Summary
          </h3>

          {/* Items List - Optimized spacing */}
          <div className="space-y-5 mb-6 max-h-[360px] overflow-y-auto pr-2 custom-scrollbar">
            {items.length === 0 ? (
              <div className="text-center text-sm text-[#564338] py-10">
                Your cart is empty
              </div>
            ) : (
              items.map(item => (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-2 -mx-2 rounded-lg hover:bg-[#fcf2e3]/50 transition-colors"
                >
                  <div className="relative w-[72px] h-[72px] rounded-xl overflow-hidden shrink-0 bg-[#ebe1d3] border border-[#ebe1d3]/50">
                    {item.image_url ? (
                      <Image alt={item.name} className="object-cover" fill sizes="72px" src={item.image_url} />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[10px] text-[#8a7266]">No image</div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-sm leading-[1.2] tracking-wider font-bold font-['Plus_Jakarta_Sans'] text-[#1f1b12] truncate">
                      {item.name}
                    </div>

                    <div className="text-[#564338] text-xs mt-1.5">
                      Quantity: {item.quantity}
                    </div>

                    <div className="text-[#974400] font-bold mt-1.5">
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Price Breakdown - Optimized spacing */}
          <div className="space-y-2.5 pt-5 border-t border-[#ebe1d3]">
            <div className="flex justify-between text-sm text-[#564338]">
              <span>Subtotal</span>
              <span className="font-medium">{formatCurrency(subTotal)}</span>
            </div>

            <div className="flex justify-between text-sm text-[#564338]">
              <span>Delivery Fee</span>
              <span className="text-[#795900] font-medium">
                To be confirmed
              </span>
            </div>

            <div className="flex justify-between text-sm text-[#564338]">
              <span>Tax (VAT)</span>
              <span className="font-medium">Calculated if applicable</span>
            </div>

            <div className="flex justify-between items-baseline pt-4 border-t border-[#ebe1d3]">
              <span className="text-[32px] leading-[1.3] font-semibold text-[#1f1b12]">
                Estimated subtotal
              </span>
              <span className="text-[24px] leading-[1.3] font-semibold text-[#974400]">
                {formatCurrency(subTotal)}
              </span>
            </div>
          </div>

          {/* Security Badge - Optimized with consistent padding */}
          <div className="mt-6 p-4 rounded-xl bg-[#fcf2e3] border border-[#fcc340]/20 flex items-center gap-3 shadow-sm">
            <span
              className="material-symbols-outlined text-[#795900] text-xl"
              data-icon="verified_user"
            >
              verified_user
            </span>
            <div className="flex-1">
              <div className="text-[11px] leading-[1.2] tracking-wider font-bold font-['Plus_Jakarta_Sans'] text-[#564338] uppercase">
                Payment setup in progress
              </div>
              <div className="text-[10px] text-[#564338]/70 mt-0.5">
                Secure payment will be enabled when a payment provider is connected
              </div>
            </div>
          </div>
        </aside>
      </div>

      <Footer />
    </main>
  );
}
