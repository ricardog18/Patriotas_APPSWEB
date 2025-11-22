# Kiosco - Módulo de Administración (Categorías y Productos)

Aplicación Next.js (App Router) con Prisma + PostgreSQL para gestionar un kiosco de comida. Este README documenta el módulo de administración recién añadido para CRUD de categorías y productos vía API REST.

## Tecnologías
- Next.js 15 (App Router)
- Prisma ORM + PostgreSQL
- Tailwind (v4) para estilos utilitarios
- Zustand para estado del pedido (front kiosk)

## Estructura relevante
```
app/
	api/
		categories/ (GET, POST)
			[id]/ (GET, PUT, DELETE)
		products/ (GET, POST)
			[id]/ (GET, PUT, DELETE)
	admin/
		layout.tsx (sidebar)
		page.tsx (panel principal)
		categories/page.tsx (listado + alta + borrar)
		products/page.tsx (listado + alta + borrar)
		components/
			CategoryForm.tsx
			ProductForm.tsx
			DeleteButton.tsx
```

## Endpoints REST
Base: `/api`

Categorías:
- `GET /api/categories` -> lista todas
- `POST /api/categories` { name:string, slug:string }
- `GET /api/categories/:id`
- `PUT /api/categories/:id` { name?:string, slug?:string }
- `DELETE /api/categories/:id` (evita borrar si tiene productos)

Productos:
- `GET /api/products` -> incluye categoría
- `POST /api/products` { name:string, price:number, image:string, categoryId:number }
- `GET /api/products/:id`
- `PUT /api/products/:id` { name?, price?, image?, categoryId? }
- `DELETE /api/products/:id`

Respuestas de error usan `{ message: string }` y códigos 400 / 404 / 409 / 500 según el caso.

## Panel de administración
Visita `/admin` para acceder al panel. Desde ahí:
- Navega a Categorías: crear y eliminar.
- Navega a Productos: crear y eliminar (necesita categorías existentes).

Las páginas usan renderizado de servidor (fetch sin cache) y componentes cliente para formularios y borrados.

## Semillas (Seed)
Ejecuta el seed para cargar datos base:

```powershell
npx prisma migrate deploy
node prisma/seed.ts
```

## Desarrollo
```powershell
npm install
npx prisma generate
npm run dev
```
Abre http://localhost:3000/admin

Si PowerShell bloquea scripts (ExecutionPolicy), puedes lanzar:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

## Pruebas manuales rápidas (curl/powershell)
```powershell
curl http://localhost:3000/api/categories
curl -X POST http://localhost:3000/api/categories -H "Content-Type: application/json" -d '{"name":"Pruebas","slug":"pruebas"}'
```

## Próximos pasos sugeridos
- Autenticación y protección de rutas `/admin`.
- Validación más robusta (zod) y mensajes localizados.
- Paginación / búsqueda en tablas.
- Subida de imágenes y CDN en lugar de strings estáticos.

---
Proyecto base: ProyectoAppsWeb (kiosco).
