'use client';

import { useState } from 'react';
import { Ruler, Smartphone } from 'lucide-react';
import productsData from '../data/products.json';

const smartphones = productsData.smartphones;

export default function RealSizeVisualizer() {
  const [selectedId, setSelectedId] = useState(smartphones[0].id);
  const [scale, setScale] = useState(1.0);

  const phone = smartphones.find((s) => s.id === selectedId) ?? smartphones[0];

  const screenAreaCm2 = (
    (phone.height_mm * phone.width_mm) /
    100
  ).toFixed(1);

  return (
    <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-lg shadow-gray-200/60 sm:p-8">
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <span className="flex size-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 ring-1 ring-violet-100">
          <Smartphone className="size-5" />
        </span>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Real Size Visualizer
          </h2>
          <p className="text-sm text-gray-500">
            Compare actual smartphone dimensions at 1:1 scale on your screen
          </p>
        </div>
      </div>

      <div className="mb-8 flex flex-col items-center gap-3">
        <label
          htmlFor="phone-select"
          className="flex items-center gap-2 text-sm font-semibold text-gray-700"
        >
          <Smartphone className="size-4 text-violet-600" />
          Select smartphone
        </label>
        <select
          id="phone-select"
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="w-full cursor-pointer rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-gray-900 shadow-sm transition focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-100"
        >
          {smartphones.map((item) => (
            <option key={item.id} value={item.id}>
              {item.brand} {item.model}
            </option>
          ))}
        </select>

        <div className="mt-2 flex w-full flex-col gap-2">
          <div className="flex items-center gap-3">
            <input
              id="scale-slider"
              type="range"
              min={0.5}
              max={1.5}
              step={0.01}
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-violet-600 [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-violet-600 [&::-moz-range-thumb]:shadow-sm [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-600 [&::-webkit-slider-thumb]:shadow-sm"
            />
            <span className="shrink-0 font-mono text-xs tabular-nums text-gray-400">
              {scale.toFixed(2)}×
            </span>
          </div>
          <p className="text-xs leading-relaxed text-gray-400">
            El tamaño por defecto es muy aproximado. Para máxima precisión,
            apoya tu teléfono actual en la pantalla para comparar o ajusta el
            deslizador.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-start lg:gap-12">
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            1:1 scale preview
          </p>

          <div
            className={`relative flex shrink-0 flex-col items-center ring-1 ring-black/10 ${phone.display_color}`}
            style={{
              width: `${phone.width_mm * scale}mm`,
              height: `${phone.height_mm * scale}mm`,
              borderRadius: '2.8rem',
              boxShadow:
                '0 25px 50px -12px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.08) inset',
            }}
          >
            <div
              className="absolute left-1/2 top-3 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/85 px-3 py-1.5 shadow-md ring-1 ring-white/10"
              style={{ minWidth: '28%' }}
            >
              <span className="size-1.5 rounded-full bg-zinc-600" />
              <span className="h-1.5 flex-1 rounded-full bg-zinc-700" />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20" />

            <div className="absolute bottom-2 left-1/2 h-1 w-1/4 -translate-x-1/2 rounded-full bg-white/20" />
          </div>
        </div>

        <div className="w-full rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2 border-b border-gray-100 pb-4">
            <Ruler className="size-4 text-violet-600" />
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-700">
              Exact measurements
            </h3>
          </div>

          <p className="mb-4 text-lg font-bold text-gray-900">
            {phone.brand}{' '}
            <span className="font-semibold text-gray-600">{phone.model}</span>
          </p>

          <dl className="space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2.5 ring-1 ring-gray-100">
              <dt className="text-sm text-gray-500">Height</dt>
              <dd className="font-mono text-sm font-semibold text-gray-900">
                {phone.height_mm} mm
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2.5 ring-1 ring-gray-100">
              <dt className="text-sm text-gray-500">Width</dt>
              <dd className="font-mono text-sm font-semibold text-gray-900">
                {phone.width_mm} mm
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2.5 ring-1 ring-gray-100">
              <dt className="text-sm text-gray-500">Thickness</dt>
              <dd className="font-mono text-sm font-semibold text-gray-900">
                {phone.thickness_mm} mm
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2.5 ring-1 ring-gray-100">
              <dt className="text-sm text-gray-500">Screen</dt>
              <dd className="font-mono text-sm font-semibold text-gray-900">
                {phone.screen_inches}&quot;
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-violet-50 px-3 py-2.5 ring-1 ring-violet-100">
              <dt className="text-sm text-violet-700">Front area</dt>
              <dd className="font-mono text-sm font-semibold text-violet-900">
                {screenAreaCm2} cm²
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
