import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
// Importamos tu base de datos
import hardwareData from '../../../data/products.json';

// 1. Agregamos "async" antes de la función
export default async function ComparePage({ params }) {
  // 2. Le decimos al código que espere (await) a que Next.js termine de leer los parámetros
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  // 1. Separar la URL usando "-vs-" como tijera
  const parts = slug.split('-vs-');
  
  // Si la URL no tiene el formato correcto, mostramos un error elegante
  if (parts.length !== 2) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Formato de URL inválido</h1>
        <p className="text-gray-500 mb-6">Usa el formato: "producto-a-vs-producto-b"</p>
        <Link href="/" className="text-blue-600 hover:underline">Volver al inicio</Link>
      </div>
    );
  }

  const id1 = parts[0];
  const id2 = parts[1];

  // 2. Buscar los productos en la base de datos (unimos CPUs y GPUs para buscar en ambas)
  const allProducts = [...hardwareData.cpus, ...hardwareData.gpus];
  const product1 = allProducts.find(p => p.id === id1);
  const product2 = allProducts.find(p => p.id === id2);

  // Si alguien escribe un producto que no existe en tu JSON
  if (!product1 || !product2) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Productos no encontrados</h1>
        <p className="text-gray-500 mb-6">Uno o ambos productos no existen en nuestra base de datos.</p>
        <Link href="/" className="text-blue-600 hover:underline">Volver al inicio</Link>
      </div>
    );
  }

  // 3. Renderizar el Duelo con los datos reales
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        {/* Encabezado del Duelo */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 flex items-center justify-center flex-wrap gap-3">
            <span>{product1.brand} {product1.model}</span> 
            <span className="text-gray-300 font-light text-xl px-2">vs</span> 
            <span>{product2.brand} {product2.model}</span>
          </h1>
          <p className="text-gray-500">Comparación técnica y rendimiento lado a lado</p>
        </div>

        {/* Tarjetas de Especificaciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Tarjeta Producto 1 */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="bg-slate-900 p-6 text-center text-white border-b-4 border-blue-500">
              <h2 className="text-2xl font-bold">{product1.model}</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="text-gray-500 font-medium">Marca</span>
                <span className="font-bold text-gray-900">{product1.brand}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="text-gray-500 font-medium">Puntaje 1080p / Multi-Core</span>
                <span className="font-bold text-blue-600">{product1.score_1080p || product1.score_multi_core} pts</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="text-gray-500 font-medium">Puntaje 1440p / Single-Core</span>
                <span className="font-bold text-blue-600">{product1.score_1440p || product1.score_single_core} pts</span>
              </div>
            </div>
          </div>

          {/* Tarjeta Producto 2 */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="bg-slate-900 p-6 text-center text-white border-b-4 border-red-500">
              <h2 className="text-2xl font-bold">{product2.model}</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="text-gray-500 font-medium">Marca</span>
                <span className="font-bold text-gray-900">{product2.brand}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="text-gray-500 font-medium">Puntaje 1080p / Multi-Core</span>
                <span className="font-bold text-red-600">{product2.score_1080p || product2.score_multi_core} pts</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="text-gray-500 font-medium">Puntaje 1440p / Single-Core</span>
                <span className="font-bold text-red-600">{product2.score_1440p || product2.score_single_core} pts</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}