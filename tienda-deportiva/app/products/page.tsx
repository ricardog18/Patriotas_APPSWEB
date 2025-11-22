import { redirect } from 'next/navigation';

export default function ProductsRedirectPage() {
  // Redirige inmediatamente al flujo de pedido
  redirect('/order');
}