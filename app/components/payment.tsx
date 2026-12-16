'use client';

import { ArrowLeft, LockKeyhole, WalletCards } from 'lucide-react';
import { useCheckoutStore } from '@/store/checkout-store';

export default function Payment() {
  const prevStep = useCheckoutStore(state => state.prevStep);

  return (
    <section className="flex-1">
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#974400]">
          Final step
        </p>
        <h1 className="font-['Noto_Serif'] text-3xl font-semibold leading-tight text-[#1f1b12] sm:text-4xl">
          Payment
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#665347]">
          Complete your order securely. Online payment is being prepared for this
          store and is not available yet.
        </p>
      </div>

      <div className="rounded-2xl border border-[#ddc1b3]/70 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex size-12 items-center justify-center rounded-xl bg-[#fcf2e3] text-[#974400]">
          <WalletCards className="size-6" />
        </div>
        <h2 className="mt-5 text-lg font-semibold text-[#2b2119]">
          Online payments are not enabled
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-6 text-[#665347]">
          We do not collect or store card details here. A verified payment
          provider will be connected before customers can submit paid orders.
        </p>
        <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#7b6a5e]">
          <LockKeyhole className="size-4" />
          Your card information is not requested on this page.
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
        <button
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#974400]/30 px-6 text-sm font-bold text-[#974400] transition hover:bg-[#974400]/5"
          onClick={prevStep}
          type="button"
        >
          <ArrowLeft className="size-4" />
          Back to review
        </button>
        <button
          className="min-h-12 flex-1 cursor-not-allowed rounded-xl bg-[#b8a99d] px-6 text-sm font-bold text-white"
          disabled
          type="button"
        >
          Payment unavailable
        </button>
      </div>
    </section>
  );
}
