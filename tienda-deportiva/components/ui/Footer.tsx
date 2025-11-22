import Link from 'next/link';

/*
 * NOTA IMPORTANTE PARA EL PREVIEW:
 *
 * Al igual que con el Navbar, usamos etiquetas <a> estándar
 * para que el código se muestre en el preview.
 *
 * EN TU PROYECTO REAL, DEBES USAR EL COMPONENTE <Link>.
 *
 * Ejemplo: <Link href="/about" className="...">Sobre Nosotros</Link>
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-between">
          
          {/* Columna de Navegación */}
          <div className="w-full sm:w-1/2 md:w-1/4 mb-6 md:mb-0">
            <h5 className="font-bold mb-2">Navegación</h5>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-700 hover:text-gray-900 hover:underline">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/order" className="text-gray-700 hover:text-gray-900 hover:underline">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-700 hover:text-gray-900 hover:underline">
                  Sobre Nosotros
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Columna Legal (Ejemplo) */}
          <div className="w-full sm:w-1/2 md:w-1/4 mb-6 md:mb-0">
            <h5 className="font-bold mb-2">Legal</h5>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-gray-700 hover:text-gray-900 hover:underline">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-gray-900 hover:underline">
                  Términos de Servicio
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna de Contacto (Ejemplo) */}
          <div className="w-full sm:w-1/2 md:w-1/4 mb-6 md:mb-0">
            <h5 className="font-bold mb-2">Contacto</h5>
            <p className="text-gray-700">
              Calle Falsa 123,
              <br />
              Ciudad, País
              <br />
              email@kiosco.com
            </p>
          </div>

        </div>
        
        {/* Línea de Copyright */}
        <div className="border-t border-gray-300 mt-8 pt-6 text-center">
          <p className="text-gray-600">
            &copy; {currentYear} Patriotas. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}