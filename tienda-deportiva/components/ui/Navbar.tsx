import Link from 'next/link';

/*
 * NOTA IMPORTANTE PARA EL PREVIEW:
 *
 * El entorno de vista previa (preview) no puede encontrar 'next/link',
 * así que usamos etiquetas <a> estándar para que el código se muestre.
 *
 * EN TU PROYECTO REAL DE NEXT.JS, DEBES USAR EL COMPONENTE <Link>:
 * 1. Asegúrate de tener: import Link from 'next/link';
 * 2. Reemplaza todas las etiquetas <a> de esta barra de navegación por <Link>.
 *
 * Ejemplo: <Link href="/" className="...">Inicio</Link>
 */

// Este es un Server Component por defecto, lo cual es perfecto para un Navbar.
export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Patriotas
        </Link>

        <div className="space-x-4">
          <Link href="/" className="hover:text-gray-300">
            Inicio
          </Link>

          <Link href="/order" className="hover:text-gray-300">
            Catálogo
          </Link>

          <Link href="/order" className="hover:text-gray-300">
            Mi Pedido
          </Link>

          <Link href="/about" className="hover:text-gray-300">
            Sobre Nosotros
          </Link>
        </div>
      </div>
    </nav>
  );
}