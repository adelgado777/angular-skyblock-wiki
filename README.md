# SkyWiki · Hypixel SkyBlock (Angular)

Web hecha con **Angular** para el trabajo por parejas «Una web, tres frameworks» (DAW · Desarrollo Web en Entorno Cliente).

**Pareja:** _Nombre Apellido1 Apellido2_ y _Nombre Apellido1 Apellido2_

## Tema y qué hace

Wiki no oficial del modo **SkyBlock** del servidor de Minecraft **Hypixel**, con datos en directo de su API pública (endpoints `resources`, que no necesitan clave):

- **Objetos**: más de 5.000 objetos del juego con buscador, filtro por rareza y categoría, estadísticas, precio de venta a NPC y favoritos. Colores de rareza como en el juego.
- **Habilidades**: nivel máximo y experiencia total de cada habilidad.
- **Mis apuntes**: formulario reactivo con validación para guardar guías y trucos.

Favoritos y apuntes se guardan en `localStorage`. Si la API falla, aparece un mensaje con botón **Reintentar**.

![Captura de la web](docs/captura.jpg)

## Cómo arrancarla

```bash
npm install
ng serve      # o: npm run dev / npm start
```

Abre http://localhost:4200

## Requisitos del trabajo

| N.º | Requisito | Dónde |
| --- | --- | --- |
| 1 | 4+ componentes propios en su archivo | `src/app/components/` (cabecera, buscador, lista-items, tarjeta-item, formulario-apunte, estado-carga) |
| 2 | Padre → hijo | `input()` en `TarjetaItem` (`[objeto]`, `[esFavorito]`) |
| 3 | Hijo → padre | `output()` `favorito` en `TarjetaItem` → `ListaItems` → página |
| 4 | Estado visible | Signals: contador ★ de la cabecera, «X de Y objetos» |
| 5 | Lista con clave única | `@for (o of objetos(); track o.id)` |
| 6 | Formulario + validación | `formulario-apunte` (Reactive Forms con `Validators`) |
| 7 | Contenido condicional | `@if` / `@else` / `@empty` («No hay objetos con ese filtro…») |
| 8 | API + `localStorage` con mensaje si falla | `services/skyblock.service.ts`, `favoritos.service.ts`, `estado-carga` |
| 9 | Estilos propios | `src/styles.css` |

**Mejoras opcionales:** router de Angular (3 páginas) y diseño adaptado a móvil.

_Proyecto de clase. No está afiliado a Hypixel ni a Mojang._
