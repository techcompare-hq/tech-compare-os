'use client';

import { useState } from 'react';
import {
  Cpu,
  Gauge,
  HardDrive,
  Layers,
  Monitor,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import hardwareData from '../data/products.json';

export default function BottleneckCalculator() {
  const [selectedCpu, setSelectedCpu] = useState(hardwareData.cpus[0].id);
  const [selectedGpu, setSelectedGpu] = useState(hardwareData.gpus[0].id);
  const [resolution, setResolution] = useState('1080p');

  const cpu = hardwareData.cpus.find((c) => c.id === selectedCpu);
  const gpu = hardwareData.gpus.find((g) => g.id === selectedGpu);

  // Lógica Matemática de Cuello de Botella
  const calculateBottleneck = () => {
    const gpuScore =
      resolution === '1080p'
        ? gpu.score_1080p
        : resolution === '1440p'
          ? gpu.score_1440p
          : gpu.score_4k;

    const ratio = (cpu.score_single_core / 15) / gpuScore;

    let result = {
      message: 'Balanced Build',
      color: 'text-green-600',
      bottleneck: 'None',
    };

    if (ratio < 0.85) {
      result = {
        message: 'CPU Bottleneck (Processor is too weak)',
        color: 'text-red-600',
        bottleneck: 'CPU',
      };
    } else if (ratio > 1.3) {
      result = {
        message: 'GPU Bottleneck (Graphics card is too weak)',
        color: 'text-orange-600',
        bottleneck: 'GPU',
      };
    }

    return result;
  };

  const status = calculateBottleneck();

  return (
    <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 shadow-lg shadow-gray-200/60 sm:p-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
          <Zap className="size-5" />
        </span>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Bottleneck Calculator
          </h2>
          <p className="text-sm text-gray-500">
            Match your processor and graphics card for a balanced build
          </p>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Cpu className="size-4 text-blue-600" />
            Select CPU
          </label>
          <select
            className="w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-900 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            value={selectedCpu}
            onChange={(e) => setSelectedCpu(e.target.value)}
          >
            {hardwareData.cpus.map((item) => (
              <option key={item.id} value={item.id}>
                {item.brand} {item.model}
              </option>
            ))}
          </select>

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white shadow-sm">
            <div className="border-b border-gray-100 bg-white px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Cpu className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Processor
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {cpu.brand} {cpu.model}
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 divide-x divide-gray-100">
              <div className="px-3 py-4 text-center">
                <div className="mx-auto mb-2 flex size-8 items-center justify-center rounded-lg bg-white text-gray-500 ring-1 ring-gray-100">
                  <Layers className="size-4" />
                </div>
                <p className="text-lg font-bold text-gray-900">{cpu.cores}</p>
                <p className="text-xs font-medium text-gray-500">Cores</p>
              </div>
              <div className="px-3 py-4 text-center">
                <div className="mx-auto mb-2 flex size-8 items-center justify-center rounded-lg bg-white text-gray-500 ring-1 ring-gray-100">
                  <Workflow className="size-4" />
                </div>
                <p className="text-lg font-bold text-gray-900">{cpu.threads}</p>
                <p className="text-xs font-medium text-gray-500">Threads</p>
              </div>
              <div className="px-3 py-4 text-center">
                <div className="mx-auto mb-2 flex size-8 items-center justify-center rounded-lg bg-white text-gray-500 ring-1 ring-gray-100">
                  <Sparkles className="size-4" />
                </div>
                <p className="text-lg font-bold text-gray-900">
                  {cpu.boost_clock_ghz}
                  <span className="text-sm font-semibold text-gray-400"> GHz</span>
                </p>
                <p className="text-xs font-medium text-gray-500">Boost Clock</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Monitor className="size-4 text-blue-600" />
            Select GPU
          </label>
          <select
            className="w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-900 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            value={selectedGpu}
            onChange={(e) => setSelectedGpu(e.target.value)}
          >
            {hardwareData.gpus.map((item) => (
              <option key={item.id} value={item.id}>
                {item.brand} {item.model}
              </option>
            ))}
          </select>

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white shadow-sm">
            <div className="border-b border-gray-100 bg-white px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Monitor className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Graphics Card
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {gpu.brand} {gpu.model}
                  </p>
                </div>
              </div>
            </div>
            <div className="border-b border-gray-100 px-4 py-4">
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2.5 ring-1 ring-gray-100">
                <div className="flex items-center gap-2">
                  <HardDrive className="size-4 text-gray-400" />
                  <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    VRAM
                  </span>
                </div>
                <span className="text-base font-bold text-gray-900">
                  {gpu.vram_gb} GB
                </span>
              </div>
            </div>
            <div className="px-4 py-4">
              <div className="mb-3 flex items-center gap-2">
                <Gauge className="size-4 text-gray-400" />
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Performance Scores
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '1080p', value: gpu.score_1080p },
                  { label: '1440p', value: gpu.score_1440p },
                  { label: '4K', value: gpu.score_4k },
                ].map((score) => (
                  <div
                    key={score.label}
                    className="rounded-lg bg-white px-2 py-3 text-center ring-1 ring-gray-100"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      {score.label}
                    </p>
                    <p className="mt-1 text-lg font-bold text-blue-600">
                      {score.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 text-center">
        <p className="mb-1 text-sm text-gray-500">
          Analysis Result for {resolution}
        </p>
        <p className={`text-xl font-bold ${status.color}`}>{status.message}</p>
      </div>
    </div>
  );
}
