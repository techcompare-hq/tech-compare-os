import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Cpu, Gauge, Globe, Mail, Rss, Ruler, TrendingUp, Zap } from "lucide-react"
import BottleneckCalculator from '../components/BottleneckCalculator';
import RealSizeVisualizer from '../components/RealSizeVisualizer';

const comparisons = [
  {
    id: "smartphones",
    category: "Smartphones",
    title: "iPhone 15 Pro vs Galaxy S24 Ultra",
    description: "Flagship cameras, chips, and battery life head to head.",
    image: "/images/phones-compare.png",
    alt: "iPhone 15 Pro next to Galaxy S24 Ultra",
    href: "/compare/iphone-15-pro-vs-galaxy-s24-ultra",
  },
  {
    id: "pc-hardware",
    category: "PC Hardware",
    title: "RTX 4070 vs RX 7800 XT",
    description: "Raster, ray tracing, and price-to-performance breakdown.",
    image: "/images/gpus-compare.png",
    alt: "RTX 4070 graphics card next to RX 7800 XT graphics card",
    href: "/compare/rtx-4070-super-vs-rx-7800-xt",
  },
  {
    id: "monitors",
    category: "Monitors",
    title: "LG UltraGear vs Samsung Odyssey",
    description: "Refresh rate, panel tech, and color accuracy compared.",
    image: "/images/monitors-compare.png",
    alt: "Two ultrawide gaming monitors side by side",
    href: "/compare/lg-ultragear-vs-samsung-odyssey",
  },
]

const footerColumns = [
  {
    title: "Compare",
    links: ["Smartphones", "PC Hardware", "Monitors", "Laptops"],
  },
  {
    title: "Tools",
    links: ["Bottleneck Calculator", "Real-Size Visualizer", "Spec Sheets"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Contact"],
  },
]

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <main className="flex-1">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden bg-white">
          {/* subtle grid backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,oklch(0.21_0.02_260/4%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.21_0.02_260/4%)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]"
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-28">
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-xs font-medium text-gray-700">
              <Zap className="size-3.5 text-blue-600" />
              Data-driven tech comparisons
            </span>

            <h1 className="mx-auto mt-6 max-w-3xl text-balance text-5xl font-extrabold leading-[1.05] tracking-tighter text-gray-900 sm:text-7xl">
              Compare Tech Before You Buy
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
              Make confident hardware decisions with side-by-side specs and interactive tools like our{" "}
              <span className="font-semibold text-gray-900">Bottleneck Calculator</span> and{" "}
              <span className="font-semibold text-gray-900">Real-Size Visualizer</span>.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-all hover:-translate-y-px hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/35 sm:w-auto"
              >
                Start Comparing
                <ArrowRight className="size-4" />
              </button>
              <button
                type="button"
                className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-6 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 sm:w-auto"
              >
                Explore Tools
              </button>
            </div>

            <div className="mx-auto mt-14 grid max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-lg shadow-gray-200/60 transition-shadow hover:shadow-xl">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                  <Gauge className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Bottleneck Calculator</p>
                  <p className="text-xs text-gray-500">Match your CPU &amp; GPU</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-lg shadow-gray-200/60 transition-shadow hover:shadow-xl">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                  <Ruler className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Real-Size Visualizer</p>
                  <p className="text-xs text-gray-500">See true dimensions</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Trending Comparisons ---------- */}
        <div className="py-12 w-full max-w-6xl mx-auto px-4">
          <BottleneckCalculator />
        </div>
        <div className="py-12 w-full max-w-6xl mx-auto px-4">
          <RealSizeVisualizer />
        </div>
        <section className="scroll-mt-20 bg-gray-50" id="smartphones">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  <TrendingUp className="size-3.5" />
                  Trending Comparisons
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tighter text-gray-900 sm:text-4xl">
                  What people are comparing now
                </h2>
              </div>
              <a href="#" className="text-sm font-medium text-gray-500 transition-colors hover:text-blue-600">
                View all comparisons
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {comparisons.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  id={item.id}
                  className="group flex scroll-mt-20 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg shadow-gray-200/70 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-gray-300/70"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-gray-200 bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-700 backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-balance text-lg font-semibold leading-snug text-gray-900">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{item.description}</p>
                    <span className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-all group-hover:-translate-y-px group-hover:bg-blue-700 group-hover:shadow-lg group-hover:shadow-blue-600/35">
                      Compare Now
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="col-span-2 sm:col-span-1">
              <a href="#" className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
                  <Cpu className="size-5" />
                </span>
                <span className="text-base font-semibold tracking-tight text-gray-900">
                  Tech-Compare <span className="font-mono text-blue-600">OS</span>
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-600">
                Compare tech before you buy, powered by real specs and interactive tools.
              </p>
            </div>

            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-gray-900">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-gray-600 transition-colors hover:text-blue-600">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Tech-Compare OS. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="Website" className="text-gray-400 transition-colors hover:text-blue-600">
                <Globe className="size-5" />
              </a>
              <a href="#" aria-label="Newsletter" className="text-gray-400 transition-colors hover:text-blue-600">
                <Mail className="size-5" />
              </a>
              <a href="#" aria-label="RSS feed" className="text-gray-400 transition-colors hover:text-blue-600">
                <Rss className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}