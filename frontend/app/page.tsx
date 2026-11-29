import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#3D3A2E] px-6 text-center">
      <div className="max-w-2xl space-y-6 rounded-3xl border-2 border-[#F4EEDB]/30 bg-[#2E2B22] p-10 shadow-[8px_8px_0px_#1E1C16]">
        <h1 className="text-5xl sm:text-6xl font-black uppercase tracking-wider text-[#F4EEDB] drop-shadow-[4px_4px_0px_#E85A2A]">
          Buyble.
        </h1>

        <p className="inline-block -rotate-1 rounded-full border border-[#F4EEDB]/60 px-4 py-1 text-lg font-bold tracking-wide text-[#F4EEDB] bg-[#E85A2A]">
          Your next unnecessary necessity.
        </p>

        <p className="text-base font-medium tracking-wide text-[#F4EEDB]/85">
          Unexpected finds for everyday life.
        </p>

        <div className="pt-4">
          <Link
            href="/products"
            className="inline-block rounded-xl border-2 border-[#F4EEDB] bg-[#E85A2A] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#F4EEDB] shadow-[4px_4px_0px_#F4EEDB] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#F4EEDB] transition-all"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </main>
  );
}