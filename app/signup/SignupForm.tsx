'use client';

import {Cake} from 'lucide-react';
import Link from 'next/link';
import {useActionState, useEffect, useState} from 'react';
import { signup } from '../actions/auth';
import { toast } from 'sonner';

export default function SignupForm() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [state, formAction, pending] = useActionState(signup, undefined);

  useEffect(() => {
    if (state?.message) {
      toast.error(state.message, {position: 'top-right'});
    }
  }, [state]);

  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-14 py-16 bg-[#fff8f1]">
      <div className="max-w-lg mx-auto w-full">
        {/* <!-- Mobile Header --> */}
        <div className="lg:hidden flex items-center space-x-2 primary mb-8">
          <Cake className="w-8 h-8" />
          <span className="display-lg title-sm tracking-tight font-black">
            New English
          </span>
        </div>
        <div className="space-y-2 mb-10">
          <h2 className="headline-md headline-md on-surface">
            Create Your Shopping Account
          </h2>
          <p className="body-md on-surface-variant">
            Already have an account?{' '}
            <Link
              className="primary font-semibold hover:underline"
              href="/login"
            >
              Sign in
            </Link>
          </p>
        </div>
        {/* <!-- Registration htmlForm --> */}
        <form className="space-y-6" action={formAction}>
          <div className="space-y-2">
            <label
              className="label-bold label-bold on-surface-variant block uppercase"
              htmlFor="name"
            >
              Full Name
            </label>
            <div className="relative group">
              <input
                className="w-full bg-white border-2 border-[#8a7266]/30 rounded-lg px-4 py-3.5 focus:ring-0 focus:border-[#fcc340] transition-colors body-md on-surface placeholder:text-[#ddc1b3]/70"
                id="name"
                name="name"
                placeholder="Samuel Adeyemi"
                required
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
              />
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined outline-variant group-focus-within:text-[#fff8f1]"
                data-icon="person"
              >
                person
              </span>
            </div>
            {state?.errors?.name && <p>{state.errors.name}</p>}
          </div>
          <div className="space-y-2">
            <label
              className="label-bold label-bold on-surface-variant block uppercase"
              htmlFor="email"
            >
              Email Address
            </label>
            <div className="relative group">
              <input
                className="w-full bg-white border-2 border-[#8a7266]/30 rounded-lg px-4 py-3.5 focus:ring-0 focus:border-[#fcc340] transition-colors body-md on-surface placeholder:text-[#ddc1b3]/70"
                id="email"
                name="email"
                placeholder="samuel@gmail.com"
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined outline-variant group-focus-within:text-[#fff8f1]"
                data-icon="mail"
              >
                mail
              </span>
              {state?.errors?.email && <p>{state.errors.email}</p>}
            </div>
          </div>
          <div className="space-y-2">
            <label
              className="label-bold label-bold on-surface-variant block uppercase"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative group">
              <input
                className="w-full bg-white border-2 border-[#8a7266]/30 rounded-lg px-4 py-3.5 focus:ring-0 focus:border-[#fcc340] transition-colors body-md on-surface placeholder:text-[#ddc1b3]/70"
                id="password"
                name="password"
                placeholder="••••••••"
                required
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined outline-variant group-focus-within:text-[#fff8f1]"
                data-icon="lock"
              >
                lock
              </span>
            </div>
            <p className="text-xs text-[#564338]/80 px-1">
              Use 8+ characters with at least one letter, number, and special character.
            </p>
            {state?.errors?.password && (
              <div>
                <p>Password must:</p>
                <ul>
                  {state.errors.password.map(error => (
                    <li key={error}>- {error}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            className="w-full bg-[#974400] text-[#ffffff] py-4 rounded-lg label-bold uppercase tracking-widest shadow-[0_4px_12px_rgba(151,68,0,0.15)] hover:bg-[#974400]/90 hover:shadow-[0_6px_20px_rgba(151,68,0,0.25)] transition-all active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-[#974400]/20"
            type="submit"
            disabled={pending}
          >
            Create Account
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-[#8a7266]">We’ll send a verification link to your email address.</p>
    </div>
      {/* <!-- Footer Credits --> */}
      <footer className="mt-20 text-center text-xs outline-variant tracking-wide label-bold uppercase">
        © New English Superstore. All Rights Reserved.
      </footer>
    </div>
  );
}