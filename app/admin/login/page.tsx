'use client';

import {adminLogin} from '@/app/actions/auth';
import {useActionState, useEffect, useState} from 'react';
import {toast} from 'sonner';

export default function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [state, formAction, pending] = useActionState(adminLogin, undefined);

  useEffect(() => {
    if (state?.message) {
      toast.error(state.message, {position: 'top-right'});
    }
  }, [state]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('error') === 'unauthorized') {
      toast.error('Your account does not have administrator access.');
    }
  }, []);

  return (
    <>
      <main className="min-h-screen flex flex-col md:flex-row">
        {/* <!-- Left Visual Side: Brand Identity & Lifestyle Image --> */}
        <section className="relative hidden md:flex md:w-1/2 lg:w-3/5 items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              alt="Warm artisanal bakery background"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCE63WqLTEQhRNumnYVV3MVuue8OD9E1LN8DK7JPuQ6nazCtYnFSBFhYyVXaUFE61J6sGaSZEHyzYVxmAFjgFoCz2iypCkbse9cfhJSSjQZF9-3THd6SB8OGGMfyXdBwJGJXIhVbAnHSi65oRi9kB25SsU-eaYjFQKLlTVoqYCT8Y_mI-ICkVpH3RjYthQY4TwrIr3VZzfme8ria_JddA8ddHW5XmTXq3arjoZ7eFAY02VwkKzD5oybpGt7NHN6QjSPE4RNc8NKBTs"
            />
            <div className="absolute inset-0 bg-[#974400]/10 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-linear-to-t from-[#974400]/40 via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 p-10 surface-container-lowest max-w-xl">
            <h1 className="display-lg mb-4 italic">New English</h1>
            <p className="body-lg opacity-90 leading-relaxed">
              Fresh bread, groceries, pastries, and household essentials trusted
              by families every day.
            </p>
            <div className="mt-12 flex items-center gap-4">
              <div className="h-px w-12 bg-[#ffffff]/50"></div>
              <span className="label-bold tracking-widest uppercase">
                Fresh Daily • Trusted Quality
              </span>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="bg-orange-300 px-4 py-2 rounded-full text-white text-sm">
                Fresh Bread Daily
              </span>

              <span className="bg-orange-300 text-white px-4 py-2 rounded-full text-sm">
                Fast Delivery
              </span>

              <span className="bg-orange-300 text-white px-4 py-2 rounded-full text-sm">
                Trusted Supermarket
              </span>
            </div>
          </div>
        </section>
        {/* <!-- Right Side: Interaction/Login Form --> */}
        <section className="flex-1 flex flex-col justify-center items-center p-6 md:p-10 bg-[#fff8f1]">
          {/* <!-- Mobile Header (Only visible on small screens) --> */}
          <div className="md:hidden mb-12 text-center">
            <h1 className="display-lg primary font-black tracking-tight">
              New English
            </h1>
          </div>
          <div className="w-full max-w-[520px]">
            <div className="mb-10">
              <h2 className="headline-md on-surface mb-2">
                Welcome Back Admin
              </h2>
              <p className="body-md on-surface-variant">
                Sign in to continue shopping fresh groceries, bakery items, and
                everyday essentials.
              </p>
            </div>
            <form className="space-y-6" action={formAction}>
              {/* <!-- Email Input --> */}
              <div className="space-y-2">
                <label
                  className="block label-bold on-surface-variant uppercase"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <div className="relative">
                  <input
                    className="w-full px-4 py-4 bg-[#ffffff] border-2 border-[#ddc1b3] rounded-lg focus:ring-0 focus:border-[#fcc340] transition-colors body-md on-surface placeholder:text-[#8a7266]"
                    id="email"
                    name="email"
                    placeholder="samuel@gmail.com"
                    required
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#8a7266]">
                    mail
                  </span>
                </div>
                {state?.errors?.email && <p>{state.errors.email}</p>}
              </div>
              {/* <!-- Password Input --> */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label
                    className="block label-bold on-surface-variant uppercase"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="label-bold secondary hover:text-[#974400] transition-colors"
                    href="#"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    className="w-full px-4 py-4 bg-[#ffffff] border-2 border-[#ddc1b3] rounded-lg focus:ring-0 focus:border-[#fcc340] transition-colors body-md on-surface"
                    id="password"
                    name="password"
                    required
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#8a7266]">
                    lock
                  </span>
                </div>
                {state?.errors?.password && <p>{state.errors.password}</p>}
              </div>

              {/* <!-- CTA Buttons --> */}
              <div className="pt-4 space-y-4">
                <button
                  className="w-full bg-[#974400] on-primary mb-3 label-bold py-5 rounded-lg tinted-shadow hover:bg-[#bb5808] active:scale-[0.98] transition-all uppercase tracking-widest"
                  type="submit"
                  disabled={pending}
                >
                  Sign In
                </button>

>
              </div>
            </form>
          </div>
        </section>
      </main>
      {/* <!-- Decoration Element (Subtle Grain/Texture Overlay) --> */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
    </>
  );
}
