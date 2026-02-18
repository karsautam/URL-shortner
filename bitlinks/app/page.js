import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center px-10 py-16">
          <p className="text-sm uppercase tracking-wide text-green-600 font-semibold">
            Simple • Fast • Reliable
          </p>

          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            The best URL shortener <br /> in the market
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-md">
            We are the most straightforward URL shortener in the world —
            no ads, no tracking, just clean links.
          </p>

          <div className="mt-8 flex gap-4">
            <Link href='/shorten'>
            <button className="px-6 py-3 rounded-lg bg-green-600 text-white  hover:bg-green-700 transition font-bold text-2xl">
              Try Now
            </button></Link>

            <Link href='/github'><button className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition font-bold text-2xl">
              GitHub
            </button></Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex items-center justify-center bg-gray-50">
          <Image
            src="/vector.jpg"
            alt="Vector illustration"
            fill
            className="object-contain p-10"
            priority
          />
        </div>

      </section>
    </main>
  );
}
