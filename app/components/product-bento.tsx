import Image from 'next/image';
import Link from 'next/link';
import ProductList from './product';

export default function ProductBento() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-24 bg-[#fffaf3]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full md:h-150">
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-high">
            <Image
              alt="An assortment of freshly baked pastries and croissants in a high-end bakery display case with soft ambient lighting"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUEzdg3qkDvY9qtJ63JNwxH4vsdKVROl4L40HcSTJPEgBDXtbYgmpVy57LMeB438bEzxe2kYq3W5jXs9fhcZh8nD3eM7yF-9Q_1ojSMGvx48HusvXmpFjrQZLNKffJvULg8YSkh2BqjNJq_pyKsiGbNINXvCsJSN0jSaBlyCDmJEfr5tRA1ajLcXEH5TdKm98pkPLzaDqaTyncVf-pdVPa_vwO4ru82yUU8-D8j3e1ihaFZWwY1I6xkmIOZrgHF8LQSdWeHD141Ko"
              fill
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#1f1b12]/80 via-transparent to-transparent flex flex-col justify-end p-8">
              <h3 className="headline-md text-white mb-2">
                Freshly Baked Daily
              </h3>
              <p className="text-white/80 body-md mb-4">
                Hot bread, meat pies, doughnuts, and pastries prepared fresh
                every morning.
              </p>
              <Link
                className="secondary-fixed label-bold flex items-center gap-2"
                href="/store"
              >
                Explore Bakery{' '}
                <span
                  className="material-symbols-outlined text-sm"
                  data-icon="east"
                >
                  east
                </span>
              </Link>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-6">
            <div className="group relative overflow-hidden rounded-xl bg-surface-container-high">
              <Image
                alt="Rich golden honey dripping from a wooden dipper into a crystal jar, backlit by warm morning sun"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-alt="Rich golden honey dripping from a wooden dipper into a crystal jar, backlit by warm morning sun"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqIhdNcrfL4i_YtYfTbgRtrT6skL-_Xl0qna0gzTDRk-XG-z3A_KvBcbLKQarY-GSs1urbHx6Mf12qfmv137lWbChy80wLMh6ciNALCQQeKpR9qM57IkNR8xL-xrfEM7LnXBIT6A7HNTa5vWFxZQSrQCavMTBshSxgYWkMHsRtBITQcByAxOPA4bNRPImYDM-SG8uiHkV1NRj5FMc2dAcqYx3u6Nxl8jmxB3a41_mWahHMUhef048p5eaFc5AV8EA0zSseJsRNhyE"
                fill
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <h3 className="title-sm text-white">Fresh Groceries</h3>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl bg-surface-container-high">
              <Image
                alt="Freshly pressed green olive oil in a clear glass bottle next to a bowl of ripe olives on a Mediterranean stone surface"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                data-alt="Freshly pressed green olive oil in a clear glass bottle next to a bowl of ripe olives on a Mediterranean stone surface"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeWlDanjua-t2tZuZ7VKLDwXGFn1l7UsNVO42MVfUcJlf86CHuXcaE3zB_2yko4m7CKw5g2MEaX615lxxC7lnU51Gjo3SKN1Tmmc7dn8QU0Vi9H5iCZ_EofsLSAte6yNJlA2nVZhlkQ5VaxkXjv2FCDZxXqYQbhvqjkveezvQNuPjRbV48incU7xT8pK_Zmb_pomwfr_486V3K-_RF60woesPwIKv4Fpg90CVuKutVnTp9tF9KevUkmhmU6aEdV5XVNtzRuf1jjEc"
                fill
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <h3 className="title-sm text-white">Household Essentials</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-surface-container-lowest py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#974400] mb-3">Fresh from the bakery</p>
              <h2 className="display-lg text-primary mb-2">Explore the Bakery</h2>
              <p className="text-on-surface-variant max-w-lg">
                Browse the latest bakery products currently available in the New English store.
              </p>
            </div>
            <Link className="rounded-xl bg-[#974400] px-5 py-3 text-sm font-bold text-white hover:bg-[#7d3800] transition-colors" href="/store?category=Bakery">
              View all products
            </Link>
          </div>
          <ProductList productType="Bakery" search="" />
        </div>
      </section>
    </>
  );
}
