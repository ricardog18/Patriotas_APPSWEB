"use client"
import { useRouter } from 'next/navigation'

export default function DeleteButton({ endpoint, label = 'Eliminar' }: { endpoint: string; label?: string }) {
  const router = useRouter()

  async function onClick() {
    if (!confirm('¿Seguro que deseas eliminar?')) return
    await fetch(endpoint, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <button className="text-red-600 hover:underline" type="button" onClick={onClick}>
      {label}
    </button>
  )
}
