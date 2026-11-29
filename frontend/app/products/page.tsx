import Link from "next/link";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

const sampleProducts: Product[] = [
  {
    id: 1,
    name: "Finger Snack Chopsticks",
    price: 89,
    category: "Random Finds",
  },
  {
    id: 2,
    name: "Mini Desktop Vacuum",
    price: 199,
    category: "Desk Therapy",
  },
  {
    id: 3,
    name: "Pocket Thermal Printer",
    price: 599,
    category: "Study Hacks",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#3D3A2E] py-12 px-6 text-[#F4EEDB]">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#F4EEDB]/20 pb-6">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-wider text-[#F4EEDB] drop-shadow-[3px_3px_0px_#E85A2A]">
              Product Finds
            </h1>
            <p className="mt-2 text-sm font-medium text-[#F4EEDB]/80">
              Unusual yet genuinely useful items from buyble.
            </p>
          </div>

          <Link
            href="/"
            className="self-start sm:self-auto rounded-xl border-2 border-[#F4EEDB] bg-[#2E2B22] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F4EEDB] shadow-[3px_3px_0px_#E85A2A] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Three Sample Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border-2 border-[#F4EEDB]/40 bg-[#2E2B22] p-6 shadow-[6px_6px_0px_#1E1C16] hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-3">
                <span className="inline-block -rotate-1 rounded-full border border-[#F4EEDB]/60 bg-[#E85A2A] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#F4EEDB]">
                  {product.category}
                </span>

                <h2 className="text-xl font-extrabold tracking-wide text-[#F4EEDB]">
                  {product.name}
                </h2>
              </div>

              <div className="mt-8 pt-4 border-t border-[#F4EEDB]/20 flex items-center justify-between">
                <span className="text-2xl font-black text-[#F4EEDB]">
                  PHP {product.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}