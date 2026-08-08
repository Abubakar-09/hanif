import Link from "next/link";
import {
  Package,
  ShoppingCart,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import Navbar from "./components/Navbar";

const page = () => {
  const cards = [
    {
      title: "Inventory",
      description:
        "Manage medicines, stock levels, suppliers, and inventory records.",
      href: "/inventory",
      color: "bg-sky-100 text-sky-600",
      button: "bg-sky-500 hover:bg-sky-600",
      icon: <Package size={32} />,
    },
    {
      title: "Sales",
      description:
        "Create bills, process sales, and manage customer transactions.",
      href: "/sales",
      color: "bg-emerald-100 text-emerald-600",
      button: "bg-emerald-500 hover:bg-emerald-600",
      icon: <ShoppingCart size={32} />,
    },
    {
      title: "Reports",
      description:
        "View sales reports, inventory summaries, and business insights.",
      href: "/reports",
      color: "bg-violet-100 text-violet-600",
      button: "bg-violet-500 hover:bg-violet-600",
      icon: <BarChart3 size={32} />,
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100">
        <div className="mx-auto max-w-7xl px-6 py-12">
          {/* Heading */}
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-bold text-gray-800">
              Pharmacy Dashboard
            </h1>

            <p className="mt-3 text-lg text-gray-500">
              Select a module to manage your pharmacy efficiently.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <div
                key={card.title}
                className="group flex flex-col rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${card.color}`}
                >
                  {card.icon}
                </div>

                <h2 className="text-2xl font-bold text-gray-800">
                  {card.title}
                </h2>

                <p className="mt-3 flex-1 text-gray-500">
                  {card.description}
                </p>

                <Link href={card.href} className="mt-8">
                  <button
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-white transition ${card.button}`}
                  >
                    Open {card.title}
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default page;
